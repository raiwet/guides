"""Makes tests/files/prospectivity.json: scikit-learn's and SciPy's answers on two public data sets, for checking the
sums that the Mineral Prospectivity Mapping and Machine Learning Guides share (models.js). Run it in the tests folder: pip install scikit-learn scipy"""
import json
import numpy as np
from scipy.stats import chi2_contingency
from sklearn.cluster import KMeans
from sklearn.datasets import load_breast_cancer, load_wine
from sklearn.decomposition import PCA
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, brier_score_loss, cohen_kappa_score, f1_score, precision_score, recall_score, roc_auc_score
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier

cancer, wine = load_breast_cancer(), load_wine()
rows, labels = cancer.data[::4, [0, 1, 4, 8, 9]].round(4), cancer.target[::4]
scaled = StandardScaler().fit_transform(rows)
line = LogisticRegression(C=1, tol=1e-10, max_iter=1000).fit(scaled, labels)
scores = line.predict_proba(scaled)[:, 1]
guess = (scores >= 0.5).astype(int)
tree = DecisionTreeClassifier(max_depth=3, min_samples_leaf=3, random_state=0).fit(rows, labels)
vectors = SVC(C=1, gamma=0.2, tol=1e-6).fit(scaled, labels)
wines = StandardScaler().fit_transform(wine.data)
parts = PCA().fit(wines)
groups = KMeans(3, n_init=50, random_state=0).fit(wines)
counts = [[14, 6], [5, 15]]
answers = {
    'rows': rows.tolist(), 'labels': labels.tolist(), 'wine': wine.data.tolist(),
    'logistic': {'base': line.intercept_[0], 'weights': line.coef_[0].tolist(), 'scores': scores.tolist()},
    'auc': roc_auc_score(labels, scores), 'ap': average_precision_score(labels, scores), 'brier': brier_score_loss(labels, scores),
    'tied': {'scores': scores.round(1).tolist(), 'auc': roc_auc_score(labels, scores.round(1)), 'ap': average_precision_score(labels, scores.round(1))},
    'recall': recall_score(labels, guess), 'precision': precision_score(labels, guess), 'f1': f1_score(labels, guess), 'kappa': cohen_kappa_score(labels, guess),
    'tree': tree.predict_proba(rows)[:, 1].tolist(), 'vectors': vectors.decision_function(scaled).tolist(),
    'components': {'share': parts.explained_variance_ratio_.tolist(), 'loads': np.abs(parts.components_[0]).tolist()},
    'groups': groups.inertia_, 'chi': {'counts': [14, 6, 5, 15], 'square': chi2_contingency(counts).statistic},
}
with open('files/prospectivity.json', 'w') as file:
    json.dump(answers, file)
    file.write('\n')
print('Made files/prospectivity.json')
