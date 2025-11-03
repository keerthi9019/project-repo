# Ransomware Detection ML Project

A comprehensive machine learning project for detecting ransomware based on PE (Portable Executable) file characteristics. The project includes advanced multi-model training pipeline, model comparison, and a REST API for making predictions.

## 🚀 Project Status

### Current Stage: Advanced Multi-Model Training & API ✅
- ✅ **Multi-model training pipeline** implemented with RandomForest, XGBoost, and LightGBM
- ✅ **Model comparison and selection** with comprehensive metrics
- ✅ **Advanced visualization** with ROC curves and confusion matrices
- ✅ **FastAPI backend** with prediction endpoint
- ✅ **Complete infrastructure** (Docker, project structure) in place
- ✅ **Feature importance analysis** and model artifacts

### 🎯 ML Pipeline Status

#### Dataset Statistics
- **Total samples**: 62,485
- **Class distribution**:
  - Malware: 35,367 (56.6%)
  - Benign: 27,118 (43.4%)
- **Features**: 15 PE file characteristics (after removing identifiers)
- **Train/Test split**: 49,988 training / 12,497 test samples

#### Multi-Model Performance Comparison

| Model | ROC-AUC | Recall | Precision | F1-Score | Accuracy | CV Mean AUC |
|-------|---------|--------|-----------|----------|----------|-------------|
| **🏆 RandomForest** | **0.9998** | **0.9952** | **0.9967** | **0.9959** | **0.9965** | **0.9996** |
| XGBoost | 0.9998 | 0.9948 | 0.9961 | 0.9955 | 0.9961 | 0.9995 |
| LightGBM | 0.9998 | 0.9937 | 0.9965 | 0.9951 | 0.9958 | 0.9996 |

**Best Model**: RandomForest (selected by highest ROC-AUC with recall as tiebreaker)

#### Top Features by Importance
1. **DllCharacteristics** - Most important across all models
2. **DebugSize** - Critical for malware detection
3. **DebugRVA** - High discriminative power
4. **MajorLinkerVersion** - Strong indicator
5. **ResourceSize** - Important for classification

## 📁 Project Structure

```
.
├── backend/                    # FastAPI application
│   ├── app/
│   │   ├── main.py           # API endpoints
│   │   ├── model.py         # Model loading/prediction
│   │   ├── predict.py       # Prediction logic
│   │   └── schemas.py       # Pydantic schemas
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/                  # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── package.json
│   └── tailwind.config.cjs
├── src/                       # Training pipeline
│   ├── train_multiple_models.py  # 🆕 Multi-model training
│   ├── train.py              # Single model training
│   ├── data_loader.py        # Dataset processing
│   └── predict.py            # Prediction utilities
├── models/                    # Saved model artifacts
│   ├── best_model.pkl        # 🆕 Best performing model
│   ├── rf_model.pkl          # 🆕 RandomForest model
│   ├── xgboost_model.pkl     # 🆕 XGBoost model
│   ├── lgbm_model.pkl        # 🆕 LightGBM model
│   ├── scaler.pkl            # 🆕 Fitted scaler
│   ├── model_metrics.json    # 🆕 Complete metrics
│   ├── feature_importance.csv # 🆕 Feature rankings
│   ├── trained_model.pkl     # Legacy single model
│   └── feature_names.csv
├── notebooks/plots/           # 🆕 Visualization outputs
│   ├── roc_curve.png         # ROC comparison
│   ├── confusion_RandomForest.png
│   ├── confusion_XGBoost.png
│   └── confusion_LightGBM.png
├── data/                      # Dataset location
│   └── dataset.csv/
│       └── data_file.csv
├── tests/                     # Test files
│   ├── test_final.py
│   ├── test_load.py
│   ├── test_model.py
│   └── test_predict.py
├── docker-compose.yml         # Services orchestration
├── requirements.txt           # Python dependencies
└── README.md                  # This file
```

## 🛠️ Tech Stack

### Machine Learning
- **Frameworks**: scikit-learn, XGBoost, LightGBM
- **Models**: RandomForest, XGBoost, LightGBM Classifiers
- **Data Processing**: pandas, numpy
- **Model Storage**: joblib
- **Visualization**: matplotlib, seaborn
- **Evaluation**: Cross-validation, ROC-AUC, confusion matrices

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation
- **uvicorn** - ASGI server
- **Docker** - Containerization

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling

### Infrastructure
- **Docker & docker-compose** - Container orchestration
- **Python virtual environments** - Dependency management

## 🚀 Quick Start

### 1. Environment Setup
```powershell
# Clone and navigate to project
cd Project

# Create virtual environment
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# Install dependencies
python -m pip install -r requirements.txt
```

### 2. Multi-Model Training (Recommended)
```powershell
# Train all models and compare performance
python src/train_multiple_models.py \
  --data data/dataset.csv/data_file.csv \
  --out-dir models \
  --plots-dir notebooks/plots \
  --random-seed 42 \
  --test-size 0.2 \
  --top-features 20 \
  --save-plot
```

### 3. Single Model Training (Legacy)
```powershell
# Train single RandomForest model
python src/train.py --data data/dataset.csv/data_file.csv --output models/trained_model.pkl
```

### 4. Start the API
```powershell
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 5. Start Frontend (Optional)
```powershell
cd frontend
npm install
npm run dev
```

## 📊 API Endpoints

### GET /health
Health check endpoint. Returns model loading status.

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true,
  "model_type": "RandomForest"
}
```

### POST /predict
Makes predictions on PE file features using the best model.

**Request Body:**
```json
{
  "features": {
    "Machine": 332,
    "DebugSize": 0,
    "DebugRVA": 0,
    "MajorImageVersion": 0,
    "MajorOSVersion": 4,
    "ExportRVA": 0,
    "ExportSize": 0,
    "IatVRA": 8192,
    "MajorLinkerVersion": 8,
    "MinorLinkerVersion": 0,
    "NumberOfSections": 3,
    "SizeOfStackReserve": 1048576,
    "DllCharacteristics": 34112,
    "ResourceSize": 672,
    "BitcoinAddresses": 0
  }
}
```

**Response:**
```json
{
  "prediction": 1,  # 1 for benign, 0 for malware
  "probability": 0.9967,
  "model_used": "RandomForest"
}
```

## 📈 Dataset Details

The dataset contains PE file characteristics extracted from both benign and ransomware samples:

- **Format**: CSV
- **Size**: 62,485 samples
- **Features**: 15 numerical features from PE headers
- **Label**: Binary (Benign=1, Malware=0)
- **Location**: `data/dataset.csv/data_file.csv`

### Feature Descriptions
1. **Machine** - PE architecture (e.g., 332 for x86)
2. **DebugSize** - Size of debug information
3. **DebugRVA** - Relative virtual address of debug info
4. **MajorImageVersion** - Major version of the image
5. **MajorOSVersion** - Major version of required OS
6. **ExportRVA** - RVA of export table
7. **ExportSize** - Size of export table
8. **IatVRA** - Import address table RVA
9. **MajorLinkerVersion** - Major version of linker
10. **MinorLinkerVersion** - Minor version of linker
11. **NumberOfSections** - Number of sections in PE
12. **SizeOfStackReserve** - Size of stack to reserve
13. **DllCharacteristics** - DLL characteristics flags
14. **ResourceSize** - Size of resource section
15. **BitcoinAddresses** - Number of Bitcoin addresses found

## 🎯 Model Training Options

### Multi-Model Training Script (`src/train_multiple_models.py`)

**Features:**
- ✅ Trains RandomForest, XGBoost, and LightGBM simultaneously
- ✅ Cross-validation for robust evaluation
- ✅ Feature importance analysis
- ✅ ROC curves and confusion matrix visualization
- ✅ Automatic best model selection
- ✅ Comprehensive metrics reporting
- ✅ Reproducible results with random seeds

**Command Line Options:**
```bash
--data PATH              # Path to CSV data file (default: data/data_file.csv)
--out-dir DIR            # Output directory for models (default: models)
--plots-dir DIR          # Directory for plots (default: notebooks/plots)
--random-seed INT        # Random seed for reproducibility (default: 42)
--test-size FLOAT        # Test set size (default: 0.2)
--top-features INT       # Number of top features to save (default: 20)
--save-plot              # Save plots instead of showing them
```

**Output Artifacts:**
- Individual model files (`rf_model.pkl`, `xgboost_model.pkl`, `lgbm_model.pkl`)
- Best model (`best_model.pkl`)
- Fitted scaler (`scaler.pkl`)
- Metrics summary (`model_metrics.json`)
- Feature importance rankings (`feature_importance.csv`)
- Visualization plots (ROC curves, confusion matrices)

## 📊 Performance Tracking

### Model History

#### 1. Multi-Model Training (2025-10-23) 🆕
- **RandomForest**: ROC-AUC=0.9998, Recall=0.9952, Precision=0.9967
- **XGBoost**: ROC-AUC=0.9998, Recall=0.9948, Precision=0.9961
- **LightGBM**: ROC-AUC=0.9998, Recall=0.9937, Precision=0.9965
- **Best Model**: RandomForest (selected by ROC-AUC + recall tiebreaker)
- **Cross-validation**: 5-fold CV with mean AUC > 0.9995 for all models

#### 2. Initial Single Model (2025-10-22)
- **RandomForest**: Accuracy=99%, F1-Score=0.99
- **Parameters**: n_estimators=100, max_depth=10, random_state=42

## 🔧 Development Commands

### Training
```bash
# Multi-model training with all options
python src/train_multiple_models.py --save-plot

# Quick single model training
python src/train.py --data data/dataset.csv/data_file.csv --output models/trained_model.pkl
```

### Testing
```bash
# Test model loading
python test_load.py

# Test predictions
python test_predict.py

# Test final pipeline
python test_final.py
```

### Docker
```bash
# Build and run with docker-compose
docker-compose up --build

# Run individual services
docker-compose up backend
docker-compose up frontend
```

## 📋 Next Steps / TODO

### Completed ✅
- [x] Multi-model training pipeline
- [x] Model comparison and selection
- [x] Advanced visualization (ROC curves, confusion matrices)
- [x] Feature importance analysis
- [x] Cross-validation evaluation
- [x] Comprehensive metrics reporting
- [x] Reproducible training with random seeds

### In Progress / Planned
- [ ] **Frontend Implementation** - Complete React UI for file uploads
- [ ] **Model Retraining API** - Endpoint to retrain models with new data
- [ ] **Real-time Monitoring** - Model performance tracking
- [ ] **A/B Testing** - Compare different model versions
- [ ] **Feature Engineering** - Advanced feature extraction
- [ ] **Hyperparameter Tuning** - Automated model optimization
- [ ] **Unit Tests** - Comprehensive test coverage
- [ ] **CI/CD Pipeline** - GitHub Actions automation
- [ ] **Documentation** - API documentation with Swagger
- [ ] **Deployment** - Production deployment guide

### Future Enhancements
- [ ] **Deep Learning Models** - Neural networks for PE analysis
- [ ] **Ensemble Methods** - Voting and stacking classifiers
- [ ] **Online Learning** - Incremental model updates
- [ ] **Multi-class Classification** - Distinguish malware types
- [ ] **Interpretability** - SHAP values and LIME explanations
- [ ] **Data Augmentation** - Synthetic sample generation
- [ ] **Active Learning** - Intelligent sample selection
- [ ] **Model Compression** - Quantization and pruning

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make changes and test thoroughly
4. Commit changes: `git commit -m 'Add amazing feature'`
5. Push to branch: `git push origin feature/amazing-feature`
6. Open a Pull Request

### Code Standards
- Follow PEP 8 for Python code
- Use type hints where appropriate
- Add docstrings for functions and classes
- Include unit tests for new features
- Update documentation for API changes

### AI Development Guidelines
See `.github/copilot-instructions.md` for AI-specific contribution guidelines and project conventions.

## 📄 License

[Add your chosen license]

---

## 🏆 Project Achievements

- ✅ **State-of-the-art Performance**: All models achieve >99.9% ROC-AUC
- ✅ **Comprehensive Evaluation**: Multi-model comparison with cross-validation
- ✅ **Production Ready**: Complete API with Docker containerization
- ✅ **Reproducible Research**: Fixed random seeds and detailed logging
- ✅ **Advanced Visualization**: ROC curves and confusion matrices
- ✅ **Feature Analysis**: Importance rankings and interpretability
- ✅ **Scalable Architecture**: Modular design for easy extension

**Last Updated**: October 23, 2025
**Status**: Production Ready ✅