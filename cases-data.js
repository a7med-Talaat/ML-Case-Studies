window.CASE_STUDIES = [
  {
    id: 1,
    lab: "Lab 1 & 2",
    type: "Choose Model",
    type_ar: "اختيار الموديل",
    difficulty: "Easy",
    title: "Predicting House Prices from Size & Bedrooms",
    title_ar: "توقع سعر الشقة من المساحة وعدد الأوض",
    scenario: "A real estate company gives you a dataset of 1,500 apartments with columns: size (m²), number of bedrooms, age, and price. They want to predict the exact price of a new apartment.",
    scenario_ar: "شركة عقارات ادتك جدول فيه 1500 شقة بأعمدة: المساحة، عدد الأوض، عمر المبنى، والسعر. وعايزين يتوقعوا السعر بالظبط لأي شقة جديدة.",
    code: `df = pd.read_csv('houses.csv')
X = df[['size', 'bedrooms', 'age']]
y = df['price']`,
    question: "Which model and evaluation metric should you use?",
    question_ar: "تستخدم أنهي موديل وأنهي مقياس تقييم (Metric)؟",
    options: [
      { en: "Multiple Linear Regression + MSE / RMSE / R²", ar: "Multiple Linear Regression مع MSE / RMSE / R²" },
      { en: "Logistic Regression + Accuracy", ar: "Logistic Regression مع Accuracy" },
      { en: "K-Means Clustering + Silhouette Score", ar: "K-Means Clustering مع Silhouette Score" },
      { en: "Simple Linear Regression + Confusion Matrix", ar: "Simple Linear Regression مع Confusion Matrix" },
    ],
    answer: 0,
    explanation: {
      en: "The target (`price`) is a **continuous number**, so this is a **Regression** task. Because there are **3 features** (not 1), use **Multiple Linear Regression** and evaluate with `MSE`, `RMSE`, `MAE`, or `R²` — never `accuracy_score` or `confusion_matrix`!",
      ar: "عمود الهدف (`price`) عبارة عن **رقم مستمر**، يعني دي مسألة **Regression**. وبما إن عندك **3 Features** (مش واحد بس)، هتستخدم **Multiple Linear Regression** وتقيم بـ `MSE` أو `RMSE` أو `MAE` أو `R²` — ومينفعش خالص تستخدم `accuracy` أو `confusion_matrix`!",
    },
    trap: {
      en: "Exam trap: Students see 'Multiple' vs 'Simple' — Simple = 1 feature only; Multiple = 2+ features.",
      ar: "فخ الامتحان: Simple Linear Regression = متغير X واحد بس! أكتر من X يبقى Multiple Linear Regression.",
    },
  },
  {
    id: 2,
    lab: "Lab 2",
    type: "Read the Code",
    type_ar: "اقرا الكود",
    difficulty: "Easy",
    title: "Why Use PolynomialFeatures Before LinearRegression?",
    title_ar: "ليه بنستخدم PolynomialFeatures قبل LinearRegression؟",
    scenario: "A company plots employee Position Level (1 to 10) vs Salary and notices the salary jumps sharply (curved upward, not a straight line). You are given this code:",
    scenario_ar: "شركة رسمت مستوى الوظيفة (من 1 لـ 10) قصاد المرتب ولاحظت إن المرتب بيزيد بمنحنى حاد لفوق (مش خط مستقيم). المعيد جابلك الكود ده:",
    code: `poly = PolynomialFeatures(degree=2)
X_poly = poly.fit_transform(X)

model = LinearRegression()
model.fit(X_poly, y)`,
    question: "What does `poly.fit_transform(X)` create, and why is `LinearRegression` still used?",
    question_ar: "سطر `poly.fit_transform(X)` بيعمل إيه؟ وليه لسه بنستخدم `LinearRegression`؟",
    options: [
      { en: "It deletes outliers from X so the line becomes straight", ar: "بيمسح الـ Outliers من X عشان الخط يستقيم" },
      { en: "It adds powered columns like x² so LinearRegression can fit a curve", ar: "بيزود أعمدة أسية زي x² عشان LinearRegression يقدر يرسم منحنى" },
      { en: "It converts Salary into Yes/No classes for classification", ar: "بيحول المرتب لـ Yes/No عشان التصنيف" },
      { en: "It scales X between 0 and 1 like MinMaxScaler", ar: "بيعمل Scaling لـ X بين 0 و 1 زي MinMaxScaler" },
    ],
    answer: 1,
    explanation: {
      en: "`PolynomialFeatures(degree=2)` transforms `[x]` into `[1, x, x²]`. Polynomial Regression is still **linear in its weights**, so the exact same `LinearRegression()` solver can fit a smooth curved line!",
      ar: "`PolynomialFeatures(degree=2)` بيحول عمود `[x]` لـ `[1, x, x²]`. ولسه الموديل خطي في أوزانه (`w`)، عشان كده بنستخدم نفس الـ `LinearRegression()` عادي وبيطلع منحنى (Curve)!",
    },
    trap: {
      en: "If someone asks: 'What happens if you set `degree=300`?' → Massive **Overfitting**!",
      ar: "لو المعيد سألك: 'إيه اللي هيحصل لو خلينا `degree=300`؟' ← **Overfitting** عنيف جداً!",
    },
  },
  {
    id: 3,
    lab: "Lab 3",
    type: "Read the Output",
    type_ar: "افهم النتيجة",
    difficulty: "Easy",
    title: "Diagnosing Train vs Test Accuracy",
    title_ar: "تشخيص Overfitting و Underfitting من النتايج",
    scenario: "A student trained a Decision Tree with no `max_depth` limit on a diabetes dataset and printed the following output:",
    scenario_ar: "طالب درب شجرة قرار (Decision Tree) من غير ما يحدد `max_depth` على داتا السكر وطلعتله النتيجة دي:",
    code: `model = DecisionTreeClassifier()
model.fit(X_train, y_train)

print("Train:", accuracy_score(y_train, model.predict(X_train)))
print("Test: ", accuracy_score(y_test, model.predict(X_test)))

# Output:
# Train: 1.00
# Test:  0.68`,
    question: "What problem does this model have, and how do you fix it?",
    question_ar: "الموديل ده عنده مشكلة إيه؟ وإزاي نحلها؟",
    options: [
      { en: "Underfitting — make the tree deeper", ar: "Underfitting — نزود عمق الشجرة" },
      { en: "Overfitting — limit `max_depth` or use Random Forest", ar: "Overfitting — نقلل `max_depth` أو نستخدم Random Forest" },
      { en: "Data leakage — remove `random_state`", ar: "Data leakage — نشيل `random_state`" },
      { en: "Perfect fit — deploy it right away", ar: "أداء ممتاز — نرفعه على طول" },
    ],
    answer: 1,
    explanation: {
      en: "`Train = 1.00` (100%!) while `Test = 0.68` is a huge 32% gap — textbook **Overfitting**! The tree memorized the training rows. Fix it by setting `max_depth` (e.g., 3–6), increasing `min_samples_leaf`, getting more data, or using a `RandomForestClassifier`.",
      ar: "`Train = 1.00` يعني قفل التدريب 100%، لكن `Test = 0.68` — فرق ضخم! ده **Overfitting** واضح (الموديل حفظ الداتا مفهمهاش). الحل: نحدد `max_depth`، نزود `min_samples_leaf`، نزود داتا، أو نستخدم `RandomForestClassifier`.",
    },
    trap: {
      en: "If BOTH Train = 0.55 and Test = 0.53 → that's **Underfitting** (model too simple).",
      ar: "لو الاتنين ضعاف (مثلاً Train = 0.55 و Test = 0.53) ← يبقى **Underfitting**!",
    },
  },
  {
    id: 4,
    lab: "Lab 8",
    type: "Find the Bug",
    type_ar: "طلع الغلطة",
    difficulty: "Medium",
    title: "Spot the Classic Scaling Bug (Data Leakage!)",
    title_ar: "طلع غلطة الـ Scaling الشهيرة (Data Leakage!)",
    scenario: "Look closely at this exact preprocessing snippet (actually found in Lab 8!). One line has a serious mistake that corrupts evaluation:",
    scenario_ar: "بص كويس على الكود ده (موجود فعلاً كغلطة في Lab 8 الأصلي!). فيه سطر فيه غلطة خطيرة بتبوظ التقييم:",
    code: `X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

scaler = MinMaxScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.fit_transform(X_test)  # <-- Check this line!

model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)`,
    bugLine: 5,
    question: "What is wrong with line 5?",
    question_ar: "إيه الغلطة اللي في السطر رقم 5؟",
    options: [
      { en: "Nothing — you must always call `fit_transform` on both sets", ar: "مفيش غلطة — لازم نعمل `fit_transform` على الاتنين" },
      { en: "It should be `scaler.transform(X_test)` so test data isn't refit/leaked", ar: "المفروض تبقى `scaler.transform(X_test)` عشان متعيدش الحساب على الـ Test" },
      { en: "It should use `StandardScaler` because KNN hates `MinMaxScaler`", ar: "لازم `StandardScaler` لأن KNN بيكره `MinMaxScaler`" },
      { en: "`X_train` should not be scaled before KNN", ar: "المفروض منعملش Scaling لـ `X_train` أصلاً قبل KNN" },
    ],
    answer: 1,
    explanation: {
      en: "Calling `fit_transform(X_test)` computes a **different** min/max on the test set! That leaks test statistics and shifts the test points onto a different scale than the training points. Always call `fit_transform(X_train)` and **only** `transform(X_test)`.",
      ar: "لما تنادي `fit_transform(X_test)` ده بيحسب min و max جداد من الـ Test، وده **Data Leakage** وبيخلي الـ Test على مقياس مختلف عن الـ Train! الصح دايماً: `fit_transform` على الـ Train و `transform` بس على الـ Test.",
    },
    trap: {
      en: "TA favorite! This exact bug appears in real student notebooks and exam snippets all the time.",
      ar: "ده أكتر سؤال فخ المعيدين بيعشقوه في الامتحانات!",
    },
  },
  {
    id: 5,
    lab: "Lab 3",
    type: "Read the Output",
    type_ar: "افهم النتيجة",
    difficulty: "Medium",
    title: "When Accuracy Lies (Imbalanced Dataset)",
    title_ar: "إمتى الـ Accuracy تكون خداعة؟ (داتا غير متوازنة)",
    scenario: "A bank builds a fraud-detection model on 1,000 transactions: 990 are normal (`0`) and only 10 are fraud (`1`). The model gets **99% accuracy**! Look at the confusion matrix:",
    scenario_ar: "بنك عمل موديل يكشف النصب في 1000 عملية: 990 عاديين (`0`) و 10 بس نصب (`1`). الموديل طلع **99% Accuracy**! بص على الـ Confusion Matrix:",
    code: `# Confusion Matrix (Rows = Actual, Cols = Predicted)
#                  Pred 0   Pred 1
# Actual 0 (Safe):   990       0
# Actual 1 (Fraud):   10       0`,
    question: "Should the bank use this model? Which metric catches the problem?",
    question_ar: "هل البنك يعتمد على الموديل ده؟ وأنهي Metric هيكشف المشكلة؟",
    options: [
      { en: "Yes! 99% accuracy is amazing", ar: "أيوة! 99% Accuracy ممتازة جداً" },
      { en: "No! It caught 0 frauds (`Recall = 0.00`). Check Recall / F1-Score", ar: "لأ! مامسكش ولا عملية نصب (`Recall = 0.00`). لازم نبص على Recall و F1" },
      { en: "No! Check `MSE` instead", ar: "لأ! لازم نستخدم `MSE` بدل Accuracy" },
      { en: "Yes! Because False Positives = 0", ar: "أيوة! لأن الـ False Positives = 0" },
    ],
    answer: 1,
    explanation: {
      en: "The model simply guessed `'Safe (0)'` every single time! Accuracy = `990/1000 = 99%`, but **Recall for Fraud = `0/10 = 0%`** (every single fraud escaped!). On imbalanced classes, always inspect **Precision, Recall, F1-Score**, and the **Confusion Matrix**.",
      ar: "الموديل ده ببساطة بيقول 'سليم (0)' على كل حاجة! عشان كده طلع 99% Accuracy، بس **Recall للنصب = 0 من 10 (صفر!)** — ولا حرامي اتمسك. لما الداتا تكون غير متوازنة، اوعى تصدق الـ Accuracy وبص على **Precision و Recall و F1**.",
    },
    trap: {
      en: "Medical/Fraud cases → **Recall** matters most (don't miss sick patients / frauds!). Spam filter → **Precision** matters most (don't block important emails!).",
      ar: "أمراض أو نصب ← أهم حاجة **Recall** (ميفوتكش مريض/حرامي). فلتر سبام ← أهم حاجة **Precision** (متحطش إيميل مهم في السبام).",
    },
  },
  {
    id: 6,
    lab: "Lab 4",
    type: "Hyperparameter Impact",
    type_ar: "تأثير الإعدادات",
    difficulty: "Medium",
    title: "Ridge vs Lasso Regularization",
    title_ar: "الفرق بين Ridge و Lasso وتأثير alpha",
    scenario: "A Linear Regression model with 50 features is overfitting badly. You compare `Ridge(alpha=10)` and `Lasso(alpha=10)`:",
    scenario_ar: "موديل Linear Regression فيه 50 Feature بيعمل Overfitting جامد. فقررت تجرب `Ridge(alpha=10)` و `Lasso(alpha=10)`:",
    code: `ridge = Ridge(alpha=10).fit(X_train, y_train)
lasso = Lasso(alpha=10).fit(X_train, y_train)

print("Zero weights in Ridge:", (ridge.coef_ == 0).sum())  # 0
print("Zero weights in Lasso:", (lasso.coef_ == 0).sum())  # 32`,
    question: "Why did Lasso turn 32 weights to exact zero while Ridge kept all 50?",
    question_ar: "ليه Lasso خلى 32 وزن يبقوا صفر بالظبط، بينما Ridge ساب الـ 50 كلهم؟",
    options: [
      { en: "Lasso uses L1 penalty (`|w|`) which can drop useless features to 0 (feature selection)", ar: "Lasso بيستخدم عقوبة L1 (`|w|`) اللي بتقدر تصفّر الـ Features الضعيفة" },
      { en: "Ridge has a bug when alpha > 1", ar: "Ridge فيه غلطة لما alpha تعدي 1" },
      { en: "Lasso is a classification model, not regression", ar: "Lasso موديل تصنيف مش Regression" },
      { en: "Setting alpha=10 always improves accuracy forever", ar: "تكبير alpha دايماً بيحسن الدقة لحد ما لا نهاية" },
    ],
    answer: 0,
    explanation: {
      en: "**Ridge (L2)** adds `α·Σw²`, shrinking all weights smoothly *close* to zero without removing them. **Lasso (L1)** adds `α·Σ|w|`, forcing weak features to **exact zero** — giving you automatic **feature selection**!",
      ar: "**Ridge (L2)** بيزود `α·Σw²` فبيصغر الأوزان بنعومة *قريب* من الصفر بس بيمسحش أي Feature. أما **Lasso (L1)** بيزود `α·Σ|w|` فبيقدر يخلي الأوزان الضعيفة **صفر بالظبط** — يعني بيعمل Feature Selection أوتوماتيك!",
    },
    trap: {
      en: "What if `alpha = 0`? Both become normal `LinearRegression()`. If `alpha` is huge (e.g., `100000`)? Both **Underfit**!",
      ar: "لو `alpha = 0` ← يرجع Linear Regression عادي. ولو `alpha` ضخمة أوي ← يحصل **Underfitting**!",
    },
  },
  {
    id: 7,
    lab: "Lab 5",
    type: "Find the Bug",
    type_ar: "طلع الغلطة",
    difficulty: "Medium",
    title: "Why Did SVM Score Poorly?",
    title_ar: "ليه موديل الـ SVM جاب نتيجة وحشة؟",
    scenario: "A student runs SVM on a dataset with `Age` (18–65) and `Salary` (15,000–150,000). Accuracy comes out terrible (~55%).",
    scenario_ar: "طالب شغل SVM على داتا فيها `Age` (من 18 لـ 65) و `Salary` (من 15,000 لـ 150,000). والـ Accuracy طلعت وحشة أوي (~55%):",
    code: `X = df[['Age', 'Salary']]
y = df['Purchased']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

model = SVC(kernel='rbf')
model.fit(X_train, y_train)
print("Accuracy:", model.score(X_test, y_test))  # 0.55`,
    bugLine: 5,
    question: "What critical step is missing before training `SVC`?",
    question_ar: "إيه الخطوة المهمة جداً اللي اتنست قبل ما ندرب `SVC`؟",
    options: [
      { en: "Feature Scaling (`StandardScaler` or `MinMaxScaler`) — `Salary` dominates `Age`", ar: "Feature Scaling (`StandardScaler`) — لأن `Salary` أكبر بكتير من `Age`" },
      { en: "One-Hot Encoding on `Salary`", ar: "One-Hot Encoding لعمود `Salary`" },
      { en: "Using `CountVectorizer` on `Age`", ar: "استخدام `CountVectorizer` على `Age`" },
      { en: "Replacing `SVC` with `KMeans`", ar: "تغيير `SVC` لـ `KMeans`" },
    ],
    answer: 0,
    explanation: {
      en: "SVM maximizes geometric **distances (margins)**. Without scaling, `Salary` (150,000) completely crushes `Age` (65). Adding `StandardScaler` usually jumps accuracy from ~55% to 85%+!",
      ar: "الـ SVM بيحسب **مسافات**! ومن غير Scaling، عمود `Salary` (150,000) بيبلع `Age` (65) تماماً. بمجرد ما تضيف `StandardScaler` الدقة بتنط فوراً!",
    },
    trap: {
      en: "Models that **NEED scaling**: SVM, KNN, Logistic/Linear (with Ridge/Lasso), K-Means, DBSCAN. Models that **DON'T need scaling**: Decision Tree, Random Forest, Naive Bayes.",
      ar: "موديلات **لازم Scaling**: SVM، KNN، Ridge/Lasso، K-Means، DBSCAN. موديلات **مش محتاجة Scaling**: Decision Tree، Random Forest، Naive Bayes!",
    },
  },
  {
    id: 8,
    lab: "Lab 5",
    type: "Hyperparameter Impact",
    type_ar: "تأثير الإعدادات",
    difficulty: "Hard",
    title: "What Happens When You Increase `C` in SVM?",
    title_ar: "إيه اللي بيحصل لما تزود قيمة `C` في الـ SVM؟",
    scenario: "In an SVM classifier with `kernel='rbf'`, you compare `C=0.1` vs `C=1000`.",
    scenario_ar: "في موديل SVM بنوع `kernel='rbf'`، جربت تقارن بين `C=0.1` و `C=1000`:",
    code: `m1 = SVC(kernel='rbf', C=0.1)
m2 = SVC(kernel='rbf', C=1000)`,
    question: "Which statement is true about `C=1000`?",
    question_ar: "أنهي جملة صح عن `C=1000`؟",
    options: [
      { en: "Wider margin, simpler boundary, higher chance of underfitting", ar: "طريق (Margin) أوسع وحدود أبسط واحتمال Underfitting أعلى" },
      { en: "Narrower margin, tries hard to classify every training point, higher risk of overfitting", ar: "طريق (Margin) أضيق وبيحاول يصنف كل نقطة صح — خطر Overfitting أعلى" },
      { en: "Converts SVM into a Decision Tree", ar: "بيحول الـ SVM لشجرة قرار" },
      { en: "Makes `C` equal to the number of clusters", ar: "بيخلي `C` تساوي عدد المجموعات" },
    ],
    answer: 1,
    explanation: {
      en: "`C` controls how strictly SVM punishes misclassified training points. **Small `C`** = softer, wider margin (ignores a few noisy points). **Huge `C`** = narrow, twisted boundary that tries to get 100% on training data → **Overfitting risk**!",
      ar: "`C` بيتحكم في صرامة الموديل مع الأخطاء. **`C` صغيرة** = طريق أوسع وأهدى (بيسامح شوية أخطاء). **`C` كبيرة أوي** = طريق ضيق وبيحاول يصنف كل نقطة تدريب صح بالعافية ← **خطر Overfitting**!",
    },
    trap: {
      en: "Notice the opposite relationship with Ridge/Lasso: big `alpha` = simpler (more regularization), big `C` = MORE complex (less regularization)!",
      ar: "خد بالك من العكس! في Ridge/Lasso زيادة `alpha` = موديل أبسط. في SVM/Logistic زيادة `C` = موديل أعقد!",
    },
  },
  {
    id: 9,
    lab: "Lab 6",
    type: "Choose Model",
    type_ar: "اختيار الموديل",
    difficulty: "Easy",
    title: "Hospital Needs Interpretable If/Else Rules",
    title_ar: "مستشفى عايزة موديل واضح تقدر تشرح قواعده للدكاترة",
    scenario: "Doctors refuse to use a 'black-box' model. They have mixed features (age, blood pressure, symptoms) with NO time to normalize values, and want a visual diagram of simple yes/no questions.",
    scenario_ar: "دكاترة في مستشفى رافضين أي موديل 'صندوق أسود' ومش عايزين يعملوا Scaling. عايزين رسمة بسيطة فيها أسئلة 'لو ... يبقى ...' يقدروا يقرأوها ويشرحوها للمريض.",
    question: "Which model fits this exact requirement best?",
    question_ar: "أنهي موديل أنسب واحد للطلب ده؟",
    options: [
      { en: "SVM with RBF kernel", ar: "SVM بـ RBF kernel" },
      { en: "Decision Tree (`DecisionTreeClassifier`)", ar: "Decision Tree (`DecisionTreeClassifier`)" },
      { en: "K-Means Clustering", ar: "K-Means Clustering" },
      { en: "KNN with K=15", ar: "KNN مع K=15" },
    ],
    answer: 1,
    explanation: {
      en: "**Decision Tree** is the most interpretable ML model: you can plot every yes/no rule with `plot_tree()`, and it requires **zero feature scaling**! (Just remember to cap `max_depth` so it doesn't overfit.)",
      ar: "**Decision Tree** أسهل موديل يتفهم ويتشرح — تقدر ترسمه كله بـ `plot_tree()` وتقرا قواعده، ومش محتاج أي **Scaling**! (بس متنساش تحدد `max_depth` عشان ميعملش Overfitting).",
    },
    trap: {
      en: "If the hospital later says: 'We care more about **maximum accuracy** than reading rules' → upgrade to **Random Forest**!",
      ar: "لو قالك: 'مش مهم نشرح القواعد، المهم **أعلى دقة** وثبات' ← روح لـ **Random Forest**!",
    },
  },
  {
    id: 10,
    lab: "Lab 6",
    type: "Read the Code",
    type_ar: "اقرا الكود",
    difficulty: "Easy",
    title: "Why `RandomForestClassifier` Beats One Tree",
    title_ar: "ليه Random Forest أحسن من شجرة واحدة؟",
    scenario: "Look at this code snippet comparing two tree models on the same Car Evaluation dataset:",
    scenario_ar: "بص على الكود ده اللي بيقارن بين موديلين على داتا تقييم العربيات:",
    code: `dt = DecisionTreeClassifier(random_state=42).fit(X_train, y_train)
rf = RandomForestClassifier(n_estimators=100, random_state=42).fit(X_train, y_train)

print("DT:", dt.score(X_test, y_test))
print("RF:", rf.score(X_test, y_test))`,
    question: "How does `RandomForestClassifier(n_estimators=100)` work internally?",
    question_ar: "`RandomForestClassifier(n_estimators=100)` بيشتغل إزاي من جوه؟",
    options: [
      { en: "It trains 100 diverse trees on random data/feature slices and takes a majority vote", ar: "بيدرب 100 شجرة مختلفة على أجزاء عشوائية من الداتا والـ Features وياخد تصويت الأغلبية" },
      { en: "It trains one tree 100 times on the exact same data and picks the last one", ar: "بيدرب شجرة واحدة 100 مرة على نفس الداتا وياخد الأخيرة" },
      { en: "It runs K-Means with 100 clusters", ar: "بيشغل K-Means بـ 100 مجموعة" },
      { en: "It removes 100 rows from the training set", ar: "بيمسح 100 صف من داتا التدريب" },
    ],
    answer: 0,
    explanation: {
      en: "Random Forest uses **Bagging** (random row samples) + **random feature subsets** at splits to build 100 diverse trees. Voting across all 100 trees dramatically reduces **overfitting** compared to a single deep tree!",
      ar: "الـ Random Forest بيعمل **Bagging** (عينات عشوائية) + **Features عشوائية** في كل تقسيمة عشان يعمل 100 شجرة متنوعة. تصويتهم مع بعض بيقلل الـ **Overfitting** جداً مقارنة بشجرة واحدة!",
    },
    trap: {
      en: "Keywords to spot: **Ensemble / Bagging / Majority Vote / `n_estimators`** → Random Forest.",
      ar: "كلمات مفتاحية في الامتحان: **Ensemble / Bagging / Majority Vote / `n_estimators`** ← Random Forest.",
    },
  },
  {
    id: 11,
    lab: "Lab 8",
    type: "Hyperparameter Impact",
    type_ar: "تأثير الإعدادات",
    difficulty: "Easy",
    title: "Choosing `K` in K-Nearest Neighbors (KNN)",
    title_ar: "اختيار قيمة `K` في موديل الـ KNN",
    scenario: "A student runs KNN with `n_neighbors=1` on a noisy dataset, then changes it to `n_neighbors=200` (out of 250 training points).",
    scenario_ar: "طالب جرب KNN مع `n_neighbors=1` على داتا فيها نويز، وبعدين غيرها وخلاها `n_neighbors=200` (من أصل 250 نقطة تدريب!):",
    code: `knn_small = KNeighborsClassifier(n_neighbors=1)
knn_huge  = KNeighborsClassifier(n_neighbors=200)`,
    question: "What happens in each case?",
    question_ar: "إيه اللي هيحصل في كل حالة من الاتنين؟",
    options: [
      { en: "`K=1` underfits, `K=200` overfits", ar: "`K=1` يعمل Underfitting، و `K=200` يعمل Overfitting" },
      { en: "`K=1` overfits (chases noise), `K=200` underfits (predicts majority class)", ar: "`K=1` يعمل Overfitting (بيجري ورا النويز)، و `K=200` يعمل Underfitting" },
      { en: "Both give identical accuracy", ar: "الاتنين هيطلعوا نفس الدقة بالظبط" },
      { en: "`K=1` removes missing values", ar: "`K=1` بيمسح القيم الفاضية" },
    ],
    answer: 1,
    explanation: {
      en: "At **`K=1`**, every point blindly copies its single nearest neighbor — memorizing noisy outliers (**Overfitting**). At **`K=200`**, it averages almost the entire dataset, ignoring local patterns (**Underfitting**). Use odd `K` values like 3, 5, 7 (via CV) to avoid ties!",
      ar: "لما **`K=1`** كل نقطة بتقلد أقرب نقطة واحدة بس فبتحفظ النويز (**Overfitting**). ولما **`K=200`** بتبص على الداتا كلها تقريباً فتنسى التفاصيل (**Underfitting**). الأفضل نختار `K` فردي (3، 5، 7) عشان مفيش تعادل!",
    },
    trap: {
      en: "Bonus: KNN works for **Regression too** (`KNeighborsRegressor`) — averages the `K` neighbors' numbers instead of voting.",
      ar: "خد بالك: الـ KNN ينفع لـ **Regression كمان** (`KNeighborsRegressor`) — بياخد متوسط أرقام أقرب `K` جيران.",
    },
  },
  {
    id: 12,
    lab: "Lab 9",
    type: "Choose Model",
    type_ar: "اختيار الموديل",
    difficulty: "Easy",
    title: "Real-Time Email Spam Filter",
    title_ar: "فلتر إيميلات سبام سريع جداً",
    scenario: "You need to classify millions of incoming text emails as `spam` or `not spam` in milliseconds using word frequencies.",
    scenario_ar: "مطلوب منك تصنف ملايين الإيميلات النصية لـ `spam` أو `عادي` في أجزاء من الثانية باستخدام تكرار الكلمات.",
    code: `vec = CountVectorizer()
X_train = vec.fit_transform(emails_train)
model = MultinomialNB()
model.fit(X_train, y_train)`,
    question: "Why is `MultinomialNB` chosen here instead of `GaussianNB`?",
    question_ar: "ليه اخترنا `MultinomialNB` هنا بدل `GaussianNB`؟",
    options: [
      { en: "`MultinomialNB` is built for discrete word counts; `GaussianNB` expects continuous bell-curve numbers", ar: "`MultinomialNB` معمول لعدّ الكلمات (النصوص)؛ بينما `GaussianNB` للأرقام المستمرة" },
      { en: "`GaussianNB` only works for clustering", ar: "`GaussianNB` بيشتغل للتجميع (Clustering) بس" },
      { en: "`MultinomialNB` does not need `CountVectorizer`", ar: "`MultinomialNB` مش محتاج `CountVectorizer`" },
      { en: "There is no difference between them", ar: "مفيش أي فرق بينهم" },
    ],
    answer: 0,
    explanation: {
      en: "`CountVectorizer` turns text into a sparse table of integer **word counts**. **`MultinomialNB`** is specifically designed for count features and is blazingly fast even with tens of thousands of words. **`GaussianNB`** is for continuous numeric features like Age, Fare, or BMI.",
      ar: "`CountVectorizer` بيحول الكلام لأعداد صحيحة تمثل **تكرار كل كلمة**. **`MultinomialNB`** مصمم مخصوص للأعداد دي وسريع جداً مع النصوص. أما **`GaussianNB`** فللأرقام المستمرة زي العمر والسعر والـ BMI.",
    },
    trap: {
      en: "Always remember: **Text + Naive Bayes** = `CountVectorizer` + `MultinomialNB` (often chained inside a `Pipeline`).",
      ar: "احفظها: **نصوص + Naive Bayes** = `CountVectorizer` + `MultinomialNB` (وغالباً جوه `Pipeline`).",
    },
  },
  {
    id: 13,
    lab: "Lab 9",
    type: "Read the Output",
    type_ar: "افهم النتيجة",
    difficulty: "Easy",
    title: "Reading the K-Means Elbow Plot",
    title_ar: "إزاي تقرا رسمة الـ Elbow Method في K-Means؟",
    scenario: "A marketing team wants to segment Mall Customers with no labels. They compute K-Means `inertia_` for `k = 1..10` and get these numbers:",
    scenario_ar: "فريق تسويق عايز يقسم زباين المول من غير Labels. حسبوا الـ `inertia_` لـ `k` من 1 لـ 10 وطلعت الأرقام دي:",
    code: `# k=1: 270000   k=2: 181000   k=3: 106000
# k=4:  73000   k=5:  44000   k=6:  37000
# k=7:  30000   k=8:  25000   k=9:  22000`,
    question: "Which value of `k` is the 'elbow', and why not just pick `k=9`?",
    question_ar: "أنهي قيمة لـ `k` هي 'الكوع' (Elbow)؟ وليه مخترناش `k=9` مع إن الـ Inertia بتاعته أقل؟",
    options: [
      { en: "`k=1` because its inertia is highest", ar: "`k=1` لأن الـ Inertia بتاعته أعلى حاجة" },
      { en: "`k=5` — inertia drops sharply until k=5, then flattens out", ar: "`k=5` — النزول الحاد بيقف تقريباً عند k=5 وبعدها التغيير بسيط" },
      { en: "`k=9` because we always want the lowest possible inertia (even k=N)", ar: "`k=9` لأننا دايماً بنختار أقل Inertia مهما كان العدد" },
      { en: "Elbow Method is only for Decision Trees", ar: "الـ Elbow Method بتستخدم في الـ Decision Tree بس" },
    ],
    answer: 1,
    explanation: {
      en: "Inertia **always** decreases as `k` grows (at `k = N` every point is its own cluster with inertia = 0!). You pick the **bend/elbow** where adding another cluster stops giving a big drop — here **`k = 5`** (also confirmed by the highest Silhouette Score on Mall Customers!).",
      ar: "الـ Inertia **دايماً** بتقل كل ما تزود `k` (ولو `k = عدد النقط` هتبقى صفر!). إنت بتختار نقطة **الكوع (Elbow)** اللي بعديها النزول بيبقى بطيء — وهنا **`k = 5`** (وكمان هي أعلى Silhouette Score!).",
    },
    trap: {
      en: "Remember: K-Means is **Unsupervised** — no `y_train`, no `accuracy_score`! Evaluate with **Inertia (Elbow)** or **Silhouette Score** (`-1` to `+1`, higher is better).",
      ar: "افتكر: K-Means ده **Unsupervised** — مفيش `y` ومفيش `accuracy`! بتقيمه بـ **Elbow / Inertia** أو **Silhouette Score**.",
    },
  },
  {
    id: 14,
    lab: "Lab 10",
    type: "Read the Output",
    type_ar: "افهم النتيجة",
    difficulty: "Medium",
    title: "What Does `-1` Mean in DBSCAN Labels?",
    title_ar: "معنى الرقم `-1` في نتايج الـ DBSCAN إيه؟",
    scenario: "After running DBSCAN on customer coordinates, you print `set(labels)` and see `{-1, 0, 1, 2, 3}`:",
    scenario_ar: "بعد ما شغلت DBSCAN على بيانات الزباين، طبعت `set(labels)` وطلعلك `{-1, 0, 1, 2, 3}`:",
    code: `model = DBSCAN(eps=5, min_samples=6)
labels = model.fit_predict(X)
print(set(labels))  # {-1, 0, 1, 2, 3}`,
    question: "How many real clusters did DBSCAN find, and what is `-1`?",
    question_ar: "الـ DBSCAN لقى كام مجموعة حقيقية؟ وإيه هو `-1`؟",
    options: [
      { en: "5 real clusters — `-1` is just cluster #1", ar: "5 مجموعات حقيقية — `-1` ده بس اسم أول مجموعة" },
      { en: "4 real clusters — `-1` marks noise / outlier points", ar: "4 مجموعات حقيقية — `-1` ده معناه نقط Noise / Outliers" },
      { en: "An error happened during training", ar: "حصل Error أثناء التدريب" },
      { en: "Negative correlation between X and y", ar: "ارتباط عكسي بين X و y" },
    ],
    answer: 1,
    explanation: {
      en: "In scikit-learn's DBSCAN, **`-1` is reserved for Noise (Outliers)** — lonely points that don't have `min_samples` neighbors inside radius `eps`. So `{-1, 0, 1, 2, 3}` means **4 real clusters** (`0, 1, 2, 3`) plus outliers!",
      ar: "في DBSCAN جوه scikit-learn، الرقم **`-1` محجوز للنقط الشاذة (Noise / Outliers)** اللي ملقتلهاش جيران كفاية جوه مسافة `eps`. يعني النتيجة دي معناها **4 مجموعات حقيقية بس** (`0, 1, 2, 3`)!",
    },
    trap: {
      en: "Look at the classic lab formula: `len(set(labels)) - (1 if -1 in labels else 0)` — that subtracts the `-1` noise label!",
      ar: "عشان كده في الكود بتاع المعيد بنكتب: `len(set(labels)) - (1 if -1 in labels else 0)` عشان نطرح الـ `-1`!",
    },
  },
  {
    id: 15,
    lab: "Lab 10",
    type: "Choose Model",
    type_ar: "اختيار الموديل",
    difficulty: "Medium",
    title: "Picking the Right Clustering Algorithm",
    title_ar: "تختار أنهي موديل Clustering للموقف ده؟",
    scenario: "A scientist has 400 samples with NO labels and wants to see a full **merge tree** showing how close every sample is to every other sample before deciding how many clusters exist.",
    scenario_ar: "باحث عنده 400 عينة من غير Labels، وعايز يشوف **شجرة دمج كاملة** توضح قرب كل عينة من التانية قبل ما يقرر هيقسمهم لكام مجموعة.",
    question: "Which clustering algorithm matches this best?",
    question_ar: "أنهي خوارزمية Clustering أنسب للموقف ده؟",
    options: [
      { en: "K-Means Clustering", ar: "K-Means Clustering" },
      { en: "DBSCAN", ar: "DBSCAN" },
      { en: "Hierarchical Clustering (Dendrogram)", ar: "Hierarchical Clustering (Dendrogram)" },
      { en: "Logistic Regression", ar: "Logistic Regression" },
    ],
    answer: 2,
    explanation: {
      en: "**Hierarchical (Agglomerative) Clustering** builds a **dendrogram** tree showing step-by-step merges from bottom to top. Cutting the tree horizontally at the longest vertical gap tells you the ideal number of clusters! (It's ideal for small datasets like 400 rows.)",
      ar: "**Hierarchical Clustering** بيعمل شجرة اسمها **Dendrogram** توريك كل خطوة دمج من تحت لفوق. بتقطعها بالعرض عند أطول خطوط رأسية عشان تختار أحسن عدد مجموعات! (ممتاز للداتا الصغيرة زي 400 صف).",
    },
    trap: {
      en: "Quick cheat sheet: **Fast & round clusters** → K-Means | **Weird shapes + outlier detection** → DBSCAN | **Small data + need a tree** → Hierarchical.",
      ar: "الخلاصة السريعة: **سريع ومجموعات مدورة** ← K-Means | **أشكال غريبة واكتشاف Outliers** ← DBSCAN | **داتا صغيرة وعايز شجرة** ← Hierarchical.",
    },
  },
  {
    id: 16,
    lab: "Lab 5 & 7",
    type: "Read the Code",
    type_ar: "اقرا الكود",
    difficulty: "Medium",
    title: "How Many Models Does `GridSearchCV` Fit?",
    title_ar: "`GridSearchCV` بيدرب كام موديل في الكود ده؟",
    scenario: "Read this `GridSearchCV` snippet carefully — classic theory/exam math question!",
    scenario_ar: "اقرا كود `GridSearchCV` ده بتركيز — ده سؤال حسابي كلاسيكي جداً في الامتحانات!",
    code: `params = {
    'n_estimators': [50, 100, 200],
    'max_depth': [3, 5]
}
grid = GridSearchCV(RandomForestClassifier(), params, cv=5)
grid.fit(X_train, y_train)`,
    question: "How many total model fits happen during `grid.fit()` (excluding the final refit)?",
    question_ar: "كام مرة الموديل هيتدرب أثناء `grid.fit()` (من غير الـ refit النهائي)؟",
    options: [
      { en: "5 fits", ar: "5 مرات" },
      { en: "6 fits", ar: "6 مرات" },
      { en: "10 fits", ar: "10 مرات" },
      { en: "30 fits (3 × 2 × 5)", ar: "30 مرة (3 × 2 × 5)" },
    ],
    answer: 3,
    explanation: {
      en: "`n_estimators` has **3** options × `max_depth` has **2** options = **6 combinations**. Each combination is trained & evaluated across **`cv = 5` folds** → `6 × 5 = 30` model fits! (Plus 1 final refit on all of `X_train` by default = 31 total.)",
      ar: "`n_estimators` فيها **3** قيم × `max_depth` فيها **2** = **6 توليفات**. كل توليفة بتتعمل على **`cv = 5` تقسيمات** ← يعني `6 × 5 = 30` مرة تدريب!",
    },
    trap: {
      en: "Formula: **`Total CV Fits = (product of param list lengths) × cv`**. Always multiply, never add!",
      ar: "القانون: **`عدد التدريبات = (حاصل ضرب أطوال كل القوائم) × cv`**. اضرب دايماً، اوعى تجمع!",
    },
  },
  {
    id: 17,
    lab: "Lab 2, 3, 4, 9",
    type: "Read the Code",
    type_ar: "اقرا الكود",
    difficulty: "Medium",
    title: "Why Use a `Pipeline`?",
    title_ar: "ليه بنستخدم `Pipeline` في الكود؟",
    scenario: "Look at this clean snippet combining scaling and a classifier:",
    scenario_ar: "بص على الكود النضيف ده اللي بيجمع الـ Scaling والموديل مع بعض:",
    code: `pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('model', LogisticRegression())
])
pipe.fit(X_train, y_train)
print(pipe.score(X_test, y_test))`,
    question: "What does `pipe.score(X_test, y_test)` do internally?",
    question_ar: "`pipe.score(X_test, y_test)` بيعمل إيه بالظبط من جوه؟",
    options: [
      { en: "Calls `fit_transform` on `X_test` then scores the model (leakage!)", ar: "بينادي `fit_transform` على `X_test` وبعدين يقيم" },
      { en: "Calls `transform` on `X_test` using train's scaler, then scores `LogisticRegression`", ar: "بينادي `transform` بس على `X_test` بنفس scaler الـ Train، وبعدين يقيم الموديل" },
      { en: "Skips the scaler completely during testing", ar: "بيطنش الـ scaler خالص وقت الاختبار" },
      { en: "Deletes `X_train` from memory", ar: "بيمسح `X_train` من الرام" },
    ],
    answer: 1,
    explanation: {
      en: "`Pipeline` guarantees safe order automatically: `.fit(X_train, y_train)` calls `fit_transform` on train, while `.predict(X_test)` / `.score(X_test, y_test)` calls **only `transform`** on test — making accidental **data leakage impossible**!",
      ar: "الـ `Pipeline` بتحميك أوتوماتيك: في `.fit(X_train)` بتعمل `fit_transform`، وفي `.score(X_test)` بتعمل **`transform` بس** — يعني مستحيل تغلط وتعمل **Data Leakage**!",
    },
    trap: {
      en: "Pipelines shine especially inside `cross_val_score` and `GridSearchCV` so each fold scales cleanly inside itself!",
      ar: "أقوى فايدة للـ Pipeline لما تدخلها جوه `cross_val_score` أو `GridSearchCV`!",
    },
  },
  {
    id: 18,
    lab: "Lab 5 & 8",
    type: "Preprocessing",
    type_ar: "تجهيز الداتا",
    difficulty: "Easy",
    title: "Outliers Are Destroying Your `StandardScaler`!",
    title_ar: "القيم الشاذة (Outliers) بوظت الـ `StandardScaler`!",
    scenario: "A dataset of monthly incomes has values mostly between \$500 and \$2,000, except 3 billionaires with \$50,000,000. Both `StandardScaler` and `MinMaxScaler` squish all normal incomes together near zero.",
    scenario_ar: "داتا مرتبات معظمها بين 500 و 2000 دولار، ما عدا 3 صفوف فيها 50 مليون دولار! `StandardScaler` و `MinMaxScaler` ضغطوا كل الناس العادية جنب الصفر.",
    question: "Which scaler from Lab 8 handles extreme outliers safely?",
    question_ar: "أنهي Scaler (من Lab 8) بيتعامل مع الـ Outliers بأمان؟",
    options: [
      { en: "`RobustScaler` (uses median and IQR)", ar: "`RobustScaler` (بيعتمد على الـ median والـ IQR)" },
      { en: "`MinMaxScaler` (still squishes everything to 0–1)", ar: "`MinMaxScaler`" },
      { en: "`LabelEncoder` (turns numbers into text)", ar: "`LabelEncoder`" },
      { en: "`CountVectorizer`", ar: "`CountVectorizer`" },
    ],
    answer: 0,
    explanation: {
      en: "Because **`median`** and **`IQR`** ignore extreme values at the edges, **`RobustScaler`** keeps normal rows properly spread out even when billionaires/outliers sit in the dataset!",
      ar: "لأن الـ **`median`** والـ **`IQR`** مش بيتأثروا بالأرقام الجنونية اللي على الأطراف، **`RobustScaler`** بيحافظ على توزيع الداتا العادية سليم حتى مع وجود Outliers ضخمة!",
    },
    trap: {
      en: "Scaler cheat sheet: Normal bell-curve → `StandardScaler` | Bounded 0–1 needed → `MinMaxScaler` | Lots of outliers → `RobustScaler`.",
      ar: "خلاصة الـ Scalers: توزيع طبيعي ← `StandardScaler` | عايزها 0–1 ← `MinMaxScaler` | فيها Outliers كتير ← `RobustScaler`.",
    },
  },
];
