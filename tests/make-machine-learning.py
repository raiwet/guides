"""Makes tests/files/machine-learning.json: scikit-learn's and SciPy's answers on public data sets, for checking the Machine Learning
Guide's own sums (algorithms.js). The shared models.js is checked by make-prospectivity.py. Run it in the tests folder:
pip install scikit-learn scipy"""
import json
import numpy as np
from scipy.cluster.hierarchy import linkage
from sklearn.cluster import DBSCAN
from sklearn.datasets import load_breast_cancer, load_diabetes, load_wine
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.ensemble import AdaBoostClassifier, GradientBoostingRegressor
from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import RBF
from sklearn.linear_model import Lasso, LinearRegression, LogisticRegression, Ridge
from sklearn.metrics import accuracy_score, cohen_kappa_score, f1_score, mean_absolute_error, r2_score, root_mean_squared_error
from sklearn.mixture import GaussianMixture
from sklearn.naive_bayes import GaussianNB
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier

cancer, wine, sugar = load_breast_cancer(), load_wine(), load_diabetes(scaled=False)
rows, labels = cancer.data[::4, [0, 1, 4, 8, 9]].round(4), cancer.target[::4]
scaled = StandardScaler().fit_transform(rows)
wines, kinds = wine.data[:, [0, 6, 9, 12]], wine.target
people, goals = sugar.data[:120, [0, 2, 3, 6, 8]], sugar.target[:120]
even = StandardScaler().fit_transform(people)
near = StandardScaler().fit_transform(wines)

plain, ridge = LinearRegression().fit(even, goals), Ridge(alpha=10).fit(even, goals)
lasso = Lasso(alpha=5, tol=1e-12, max_iter=100000).fit(even, goals)
kriged = GaussianProcessRegressor(1600 * RBF(1.5), alpha=400, optimizer=None).fit(even[:60], goals[:60] - goals[:60].mean())
value, unsure = kriged.predict(even[60:80], return_std=True)
climb = GradientBoostingRegressor(n_estimators=40, max_depth=2, min_samples_leaf=3, learning_rate=0.1, random_state=0).fit(people, goals)
turns = AdaBoostClassifier(DecisionTreeClassifier(max_depth=1), n_estimators=15).fit(rows, labels)
crowd = DBSCAN(eps=0.8, min_samples=5).fit(near)
clouds = GaussianMixture(3, n_init=20, random_state=0, tol=1e-9, max_iter=2000).fit(near)
guess = GaussianNB().fit(wines, kinds).predict(wines)
answers = {
    'rows': rows.tolist(), 'labels': labels.tolist(), 'wines': wines.tolist(), 'kinds': kinds.tolist(), 'people': people.tolist(), 'goals': goals.tolist(), 'near': near.tolist(), 'even': even.tolist(),
    'linear': {'base': plain.intercept_, 'weights': plain.coef_.tolist()}, 'ridge': ridge.coef_.tolist(), 'lasso': lasso.coef_.tolist(),
    'gaussian': {'value': (value + goals[:60].mean()).tolist(), 'unsure': unsure.tolist()}, 'climb': climb.predict(people).tolist(),
    'bayes': GaussianNB().fit(wines, kinds).predict_proba(wines).tolist(), 'discriminant': LinearDiscriminantAnalysis().fit(wines, kinds).predict_proba(wines).tolist(),
    'multinomial': LogisticRegression(C=1, tol=1e-10, max_iter=5000).fit(near, kinds).predict_proba(near).tolist(),
    'adaboost': {'says': turns.estimator_weights_.tolist(), 'right': turns.score(rows, labels)},
    'line': SVC(C=1, kernel='linear', tol=1e-6).fit(scaled, labels).decision_function(scaled).tolist(), 'curve': SVC(C=1, kernel='poly', degree=3, gamma=0.2, coef0=1, tol=1e-6).fit(scaled, labels).decision_function(scaled).tolist(),
    'density': crowd.labels_.tolist(), 'joins': {how: linkage(near[:40], name)[:, 2].tolist() for how, name in [('ward', 'ward'), ('single', 'single'), ('complete', 'complete'), ('average', 'average')]},
    'mixture': {'fit': clouds.score(near), 'bic': clouds.bic(near)},
    'errors': {'mae': mean_absolute_error(goals, plain.predict(even)), 'rmse': root_mean_squared_error(goals, plain.predict(even)), 'r2': r2_score(goals, plain.predict(even)), 'guesses': plain.predict(even).tolist()},
    'sorted': {'guess': guess.tolist(), 'accuracy': accuracy_score(kinds, guess), 'f1': f1_score(kinds, guess, average='macro'), 'kappa': cohen_kappa_score(kinds, guess)},
}
with open('files/machine-learning.json', 'w') as file:
    json.dump(answers, file)
    file.write('\n')
print('Made files/machine-learning.json')
