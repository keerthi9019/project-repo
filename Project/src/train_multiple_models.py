#!/usr/bin/env python3
"""
Multi-Model Training Script for PE Feature Classification

Trains and evaluates three classifiers (RandomForest, XGBoost, LightGBM) on PE features,
saves models, computes metrics, and generates plots.
"""

import argparse
import json
import logging
import os
import sys
from pathlib import Path
from typing import Dict, List, Tuple, Any

import joblib
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import seaborn as sns
from lightgbm import LGBMClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score, 
    roc_auc_score, confusion_matrix, classification_report, roc_curve
)
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from xgboost import XGBClassifier

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def parse_args():
    """Parse command line arguments."""
    parser = argparse.ArgumentParser(description='Train multiple ML models on PE features')
    parser.add_argument('--data', default='data/data_file.csv', 
                       help='Path to CSV data file (default: data/data_file.csv)')
    parser.add_argument('--out-dir', default='models', 
                       help='Output directory for models (default: models)')
    parser.add_argument('--plots-dir', default='notebooks/plots', 
                       help='Directory for plots (default: notebooks/plots)')
    parser.add_argument('--random-seed', type=int, default=42, 
                       help='Random seed for reproducibility (default: 42)')
    parser.add_argument('--test-size', type=float, default=0.2, 
                       help='Test set size (default: 0.2)')
    parser.add_argument('--top-features', type=int, default=20, 
                       help='Number of top features to save (default: 20)')
    parser.add_argument('--save-plot', action='store_true', 
                       help='Save plots instead of showing them')
    return parser.parse_args()

def load_and_preprocess_data(data_path: str, random_seed: int) -> Tuple[pd.DataFrame, pd.Series]:
    """Load and preprocess the dataset."""
    logger.info(f"Loading data from {data_path}")
    
    # Load data
    df = pd.read_csv(data_path)
    logger.info(f"Loaded {len(df)} rows and {len(df.columns)} columns")
    
    # Drop identifier columns if present
    identifier_cols = ['FileName', 'md5Hash']
    cols_to_drop = [col for col in identifier_cols if col in df.columns]
    if cols_to_drop:
        df = df.drop(columns=cols_to_drop)
        logger.info(f"Dropped identifier columns: {cols_to_drop}")
    
    # Find label column
    label_col = None
    if 'Label' in df.columns:
        label_col = 'Label'
    elif 'Benign' in df.columns:
        label_col = 'Benign'
    else:
        # Look for first column with only 0/1 values
        for col in df.columns:
            if df[col].dtype in ['int64', 'int32'] and set(df[col].unique()).issubset({0, 1}):
                label_col = col
                break
    
    if label_col is None:
        logger.error("No label column found. Expected 'Label' or 'Benign' or a column with only 0/1 values.")
        sys.exit(1)
    
    logger.info(f"Using label column: {label_col}")
    
    # Handle missing values
    initial_rows = len(df)
    df = df.dropna()
    dropped_rows = initial_rows - len(df)
    if dropped_rows > 0:
        logger.info(f"Dropped {dropped_rows} rows with missing values")
    
    # Separate features and target
    y = df[label_col]
    X = df.drop(columns=[label_col])
    
    # Keep only numeric features
    numeric_cols = X.select_dtypes(include=[np.number]).columns
    non_numeric_cols = X.select_dtypes(exclude=[np.number]).columns
    if len(non_numeric_cols) > 0:
        logger.info(f"Dropping non-numeric columns: {list(non_numeric_cols)}")
        X = X[numeric_cols]
    
    logger.info(f"Final dataset: {len(X)} samples, {len(X.columns)} features")
    logger.info(f"Class distribution: {y.value_counts().to_dict()}")
    
    return X, y

def train_models(X_train: np.ndarray, X_test: np.ndarray, y_train: np.ndarray, 
                y_test: np.ndarray, random_seed: int) -> Dict[str, Any]:
    """Train all models and return results."""
    
    models = {
        'RandomForest': RandomForestClassifier(
            n_estimators=200, random_state=random_seed, n_jobs=-1
        ),
        'XGBoost': XGBClassifier(
            use_label_encoder=False, eval_metric='logloss', 
            random_state=random_seed, n_jobs=4
        ),
        'LightGBM': LGBMClassifier(
            random_state=random_seed, n_jobs=-1
        )
    }
    
    results = {}
    
    for name, model in models.items():
        logger.info(f"Training {name}...")
        
        # Train model
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        y_pred_proba = model.predict_proba(X_test)[:, 1]
        
        # Compute metrics
        accuracy = accuracy_score(y_test, y_pred)
        precision = precision_score(y_test, y_pred)
        recall = recall_score(y_test, y_pred)
        f1 = f1_score(y_test, y_pred)
        roc_auc = roc_auc_score(y_test, y_pred_proba)
        
        # Confusion matrix
        cm = confusion_matrix(y_test, y_pred)
        
        # Cross-validation
        cv_scores = cross_val_score(model, X_train, y_train, cv=5, scoring='roc_auc')
        cv_mean_auc = cv_scores.mean()
        cv_std_auc = cv_scores.std()
        
        # Feature importances
        if hasattr(model, 'feature_importances_'):
            feature_importances = model.feature_importances_
        else:
            feature_importances = None
        
        results[name] = {
            'model': model,
            'metrics': {
                'accuracy': accuracy,
                'precision': precision,
                'recall': recall,
                'f1': f1,
                'roc_auc': roc_auc,
                'cv_mean_auc': cv_mean_auc,
                'cv_std_auc': cv_std_auc
            },
            'predictions': {
                'y_pred': y_pred,
                'y_pred_proba': y_pred_proba
            },
            'confusion_matrix': cm,
            'feature_importances': feature_importances
        }
        
        logger.info(f"{name} - ROC-AUC: {roc_auc:.4f}, Recall: {recall:.4f}")
    
    return results

def save_models_and_artifacts(results: Dict[str, Any], scaler: StandardScaler, 
                            feature_names: List[str], out_dir: str, 
                            top_features: int, random_seed: int):
    """Save all models and artifacts."""
    
    # Create output directory
    os.makedirs(out_dir, exist_ok=True)
    
    # Save individual models
    for name, result in results.items():
        model_path = os.path.join(out_dir, f"{name.lower().replace(' ', '_')}_model.pkl")
        joblib.dump(result['model'], model_path)
        logger.info(f"Saved {name} model to {model_path}")
    
    # Save scaler
    scaler_path = os.path.join(out_dir, "scaler.pkl")
    joblib.dump(scaler, scaler_path)
    logger.info(f"Saved scaler to {scaler_path}")
    
    # Choose best model
    best_model_name = None
    best_roc_auc = -1
    best_recall = -1
    
    for name, result in results.items():
        roc_auc = result['metrics']['roc_auc']
        recall = result['metrics']['recall']
        
        if roc_auc > best_roc_auc + 1e-4:
            best_model_name = name
            best_roc_auc = roc_auc
            best_recall = recall
        elif abs(roc_auc - best_roc_auc) <= 1e-4 and recall > best_recall:
            best_model_name = name
            best_roc_auc = roc_auc
            best_recall = recall
    
    # Save best model
    best_model_path = os.path.join(out_dir, "best_model.pkl")
    joblib.dump(results[best_model_name]['model'], best_model_path)
    logger.info(f"Best model: {best_model_name} (ROC-AUC: {best_roc_auc:.4f})")
    
    # Save metrics
    metrics_data = {
        'random_seed': random_seed,
        'chosen_model': best_model_name,
        'models': {}
    }
    
    for name, result in results.items():
        metrics_data['models'][name] = result['metrics']
    
    metrics_path = os.path.join(out_dir, "model_metrics.json")
    with open(metrics_path, 'w') as f:
        json.dump(metrics_data, f, indent=2)
    logger.info(f"Saved metrics to {metrics_path}")
    
    # Save feature importances
    importance_data = []
    for name, result in results.items():
        if result['feature_importances'] is not None:
            importances = result['feature_importances']
            # Get top N features
            top_indices = np.argsort(importances)[-top_features:][::-1]
            
            for idx in top_indices:
                importance_data.append({
                    'model': name,
                    'feature': feature_names[idx],
                    'importance': importances[idx]
                })
    
    importance_df = pd.DataFrame(importance_data)
    importance_df = importance_df.sort_values(['model', 'importance'], ascending=[True, False])
    importance_path = os.path.join(out_dir, "feature_importance.csv")
    importance_df.to_csv(importance_path, index=False)
    logger.info(f"Saved feature importances to {importance_path}")

def create_plots(results: Dict[str, Any], y_test: np.ndarray, plots_dir: str, save_plot: bool):
    """Create ROC curves and confusion matrix plots."""
    
    # Create plots directory
    os.makedirs(plots_dir, exist_ok=True)
    
    # Set style
    plt.style.use('default')
    sns.set_palette("husl")
    
    # ROC Curve
    plt.figure(figsize=(10, 8))
    for name, result in results.items():
        y_pred_proba = result['predictions']['y_pred_proba']
        fpr, tpr, _ = roc_curve(y_test, y_pred_proba)
        roc_auc = result['metrics']['roc_auc']
        plt.plot(fpr, tpr, label=f'{name} (AUC = {roc_auc:.3f})', linewidth=2)
    
    plt.plot([0, 1], [0, 1], 'k--', label='Random Classifier')
    plt.xlim([0.0, 1.0])
    plt.ylim([0.0, 1.05])
    plt.xlabel('False Positive Rate')
    plt.ylabel('True Positive Rate')
    plt.title('ROC Curves Comparison')
    plt.legend(loc="lower right")
    plt.grid(True, alpha=0.3)
    
    roc_path = os.path.join(plots_dir, "roc_curve.png")
    plt.savefig(roc_path, dpi=300, bbox_inches='tight')
    logger.info(f"Saved ROC curve to {roc_path}")
    
    if not save_plot:
        plt.show()
    else:
        plt.close()
    
    # Confusion Matrices
    for name, result in results.items():
        cm = result['confusion_matrix']
        
        plt.figure(figsize=(8, 6))
        sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', 
                   xticklabels=['Malware', 'Benign'],
                   yticklabels=['Malware', 'Benign'])
        plt.title(f'Confusion Matrix - {name}')
        plt.ylabel('True Label')
        plt.xlabel('Predicted Label')
        
        cm_path = os.path.join(plots_dir, f"confusion_{name}.png")
        plt.savefig(cm_path, dpi=300, bbox_inches='tight')
        logger.info(f"Saved confusion matrix to {cm_path}")
        
        if not save_plot:
            plt.show()
        else:
            plt.close()

def print_summary(results: Dict[str, Any], best_model_name: str):
    """Print a summary table of results."""
    
    print("\n" + "="*80)
    print("MODEL PERFORMANCE SUMMARY")
    print("="*80)
    
    # Header
    print(f"{'Model':<12} {'ROC-AUC':<8} {'Recall':<8} {'Precision':<10} {'F1-Score':<10} {'Accuracy':<10}")
    print("-" * 80)
    
    # Results for each model
    for name, result in results.items():
        metrics = result['metrics']
        print(f"{name:<12} {metrics['roc_auc']:<8.4f} {metrics['recall']:<8.4f} "
              f"{metrics['precision']:<10.4f} {metrics['f1']:<10.4f} {metrics['accuracy']:<10.4f}")
    
    print("-" * 80)
    print(f"Best Model: {best_model_name}")
    print(f"Best ROC-AUC: {results[best_model_name]['metrics']['roc_auc']:.4f}")
    print(f"Best Recall: {results[best_model_name]['metrics']['recall']:.4f}")
    print("="*80)

def main():
    """Main function."""
    args = parse_args()
    
    # Set random seed
    np.random.seed(args.random_seed)
    
    logger.info("Starting multi-model training pipeline")
    logger.info(f"Random seed: {args.random_seed}")
    
    # Load and preprocess data
    X, y = load_and_preprocess_data(args.data, args.random_seed)
    
    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=args.test_size, stratify=y, random_state=args.random_seed
    )
    
    logger.info(f"Train set: {len(X_train)} samples, Test set: {len(X_test)} samples")
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train models
    results = train_models(X_train_scaled, X_test_scaled, y_train, y_test, args.random_seed)
    
    # Save models and artifacts
    save_models_and_artifacts(results, scaler, list(X.columns), args.out_dir, 
                            args.top_features, args.random_seed)
    
    # Create plots
    create_plots(results, y_test, args.plots_dir, args.save_plot)
    
    # Print summary
    best_model_name = None
    best_roc_auc = -1
    best_recall = -1
    
    for name, result in results.items():
        roc_auc = result['metrics']['roc_auc']
        recall = result['metrics']['recall']
        
        if roc_auc > best_roc_auc + 1e-4:
            best_model_name = name
            best_roc_auc = roc_auc
            best_recall = recall
        elif abs(roc_auc - best_roc_auc) <= 1e-4 and recall > best_recall:
            best_model_name = name
            best_roc_auc = roc_auc
            best_recall = recall
    
    print_summary(results, best_model_name)
    
    logger.info("Training pipeline completed successfully!")
    return 0

if __name__ == "__main__":
    sys.exit(main())
