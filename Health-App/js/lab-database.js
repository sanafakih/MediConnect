// ============================================
// LAB TESTS DATABASE
// Reference ranges and condition logic
// ============================================

const LAB_TESTS_DB = {
  glucose: {
    id: 'glucose',
    name: 'Blood Glucose',
    unit: 'mg/dL',
    category: 'Metabolic',
    icon: '🩸',
    normalMin: 70,
    normalMax: 100,
    description: 'Measures blood sugar level',
    conditions: {
      high: ['Diabetes', 'Pre-Diabetes', 'Cushing Syndrome'],
      low: ['Hypoglycemia', 'Insulinoma', 'Adrenal Insufficiency']
    }
  },
  hemoglobin: {
    id: 'hemoglobin',
    name: 'Hemoglobin (Hgb)',
    unit: 'g/dL',
    category: 'Complete Blood Count',
    icon: '🔴',
    normalMin: 12.0,
    normalMax: 17.5,
    description: 'Oxygen-carrying protein in red blood cells',
    conditions: {
      high: ['Polycythemia Vera', 'Lung Disease', 'Dehydration'],
      low: ['Anemia', 'Iron Deficiency', 'Vitamin B12 Deficiency']
    }
  },
  wbc: {
    id: 'wbc',
    name: 'White Blood Cells (WBC)',
    unit: 'cells/μL',
    category: 'Complete Blood Count',
    icon: '⚪',
    normalMin: 4000,
    normalMax: 11000,
    description: 'Immune system cells that fight infection',
    conditions: {
      high: ['Infection', 'Leukemia', 'Inflammation'],
      low: ['Bone Marrow Disorder', 'Autoimmune Disease', 'Severe Infection']
    }
  },
  platelets: {
    id: 'platelets',
    name: 'Platelets (PLT)',
    unit: 'cells/μL',
    category: 'Complete Blood Count',
    icon: '🟡',
    normalMin: 150000,
    normalMax: 400000,
    description: 'Cells that help blood clotting',
    conditions: {
      high: ['Thrombocytosis', 'Iron Deficiency', 'Inflammatory Disease'],
      low: ['Thrombocytopenia', 'Leukemia', 'ITP']
    }
  },
  hematocrit: {
    id: 'hematocrit',
    name: 'Hematocrit (HCT)',
    unit: '%',
    category: 'Complete Blood Count',
    icon: '💉',
    normalMin: 36,
    normalMax: 52,
    description: 'Percentage of red blood cells in blood',
    conditions: {
      high: ['Polycythemia', 'Dehydration', 'COPD'],
      low: ['Anemia', 'Hemorrhage', 'Bone Marrow Failure']
    }
  },
  alt: {
    id: 'alt',
    name: 'ALT (Alanine Transaminase)',
    unit: 'U/L',
    category: 'Liver Function',
    icon: '🫁',
    normalMin: 7,
    normalMax: 56,
    description: 'Enzyme indicating liver health',
    conditions: {
      high: ['Hepatitis', 'Liver Disease', 'Fatty Liver', 'Medication Side Effects'],
      low: []
    }
  },
  ast: {
    id: 'ast',
    name: 'AST (Aspartate Transaminase)',
    unit: 'U/L',
    category: 'Liver Function',
    icon: '🫀',
    normalMin: 10,
    normalMax: 40,
    description: 'Enzyme related to liver and heart health',
    conditions: {
      high: ['Liver Disease', 'Heart Attack', 'Muscle Damage'],
      low: []
    }
  },
  bilirubin: {
    id: 'bilirubin',
    name: 'Total Bilirubin',
    unit: 'mg/dL',
    category: 'Liver Function',
    icon: '🟠',
    normalMin: 0.1,
    normalMax: 1.2,
    description: 'Breakdown product of red blood cells',
    conditions: {
      high: ['Jaundice', 'Hepatitis', 'Liver Cirrhosis', 'Hemolytic Anemia'],
      low: []
    }
  },
  creatinine: {
    id: 'creatinine',
    name: 'Creatinine',
    unit: 'mg/dL',
    category: 'Kidney Function',
    icon: '🫘',
    normalMin: 0.6,
    normalMax: 1.2,
    description: 'Waste product filtered by kidneys',
    conditions: {
      high: ['Kidney Disease', 'Chronic Kidney Disease', 'Dehydration'],
      low: ['Muscle Wasting', 'Malnutrition', 'Liver Disease']
    }
  },
  bun: {
    id: 'bun',
    name: 'BUN (Blood Urea Nitrogen)',
    unit: 'mg/dL',
    category: 'Kidney Function',
    icon: '💧',
    normalMin: 7,
    normalMax: 20,
    description: 'Measures kidney filtering efficiency',
    conditions: {
      high: ['Kidney Disease', 'Dehydration', 'Heart Failure'],
      low: ['Liver Failure', 'Overhydration', 'Malnutrition']
    }
  },
  cholesterol_total: {
    id: 'cholesterol_total',
    name: 'Total Cholesterol',
    unit: 'mg/dL',
    category: 'Lipid Panel',
    icon: '💛',
    normalMin: 0,
    normalMax: 200,
    description: 'Total blood cholesterol level',
    conditions: {
      high: ['Hypercholesterolemia', 'Cardiovascular Disease Risk', 'Hypothyroidism'],
      low: ['Malnutrition', 'Hyperthyroidism']
    }
  },
  ldl: {
    id: 'ldl',
    name: 'LDL Cholesterol',
    unit: 'mg/dL',
    category: 'Lipid Panel',
    icon: '🔶',
    normalMin: 0,
    normalMax: 100,
    description: 'Bad cholesterol — linked to heart disease',
    conditions: {
      high: ['Atherosclerosis', 'Heart Disease Risk', 'Stroke Risk'],
      low: []
    }
  },
  hdl: {
    id: 'hdl',
    name: 'HDL Cholesterol',
    unit: 'mg/dL',
    category: 'Lipid Panel',
    icon: '💚',
    normalMin: 40,
    normalMax: 999,
    description: 'Good cholesterol — protective for heart',
    conditions: {
      high: [],
      low: ['Cardiovascular Risk', 'Metabolic Syndrome', 'Diabetes']
    }
  },
  triglycerides: {
    id: 'triglycerides',
    name: 'Triglycerides',
    unit: 'mg/dL',
    category: 'Lipid Panel',
    icon: '🟤',
    normalMin: 0,
    normalMax: 150,
    description: 'Type of fat found in blood',
    conditions: {
      high: ['Hypertriglyceridemia', 'Pancreatitis Risk', 'Metabolic Syndrome', 'Diabetes'],
      low: []
    }
  },
  tsh: {
    id: 'tsh',
    name: 'TSH (Thyroid Stimulating Hormone)',
    unit: 'mIU/L',
    category: 'Thyroid',
    icon: '🦋',
    normalMin: 0.4,
    normalMax: 4.0,
    description: 'Controls thyroid gland activity',
    conditions: {
      high: ['Hypothyroidism', 'Hashimoto Thyroiditis'],
      low: ['Hyperthyroidism', 'Graves Disease', 'Thyroid Nodule']
    }
  },
  t4: {
    id: 't4',
    name: 'Free T4 (Thyroxine)',
    unit: 'ng/dL',
    category: 'Thyroid',
    icon: '🦋',
    normalMin: 0.8,
    normalMax: 1.8,
    description: 'Main thyroid hormone in blood',
    conditions: {
      high: ['Hyperthyroidism', 'Thyroiditis'],
      low: ['Hypothyroidism', 'Pituitary Disorder']
    }
  },
  vitamin_d: {
    id: 'vitamin_d',
    name: 'Vitamin D (25-OH)',
    unit: 'ng/mL',
    category: 'Vitamins & Minerals',
    icon: '☀️',
    normalMin: 30,
    normalMax: 100,
    description: 'Essential for bone and immune health',
    conditions: {
      high: ['Vitamin D Toxicity', 'Hypercalcemia'],
      low: ['Vitamin D Deficiency', 'Osteomalacia', 'Rickets', 'Immune Dysfunction']
    }
  },
  vitamin_b12: {
    id: 'vitamin_b12',
    name: 'Vitamin B12',
    unit: 'pg/mL',
    category: 'Vitamins & Minerals',
    icon: '🔵',
    normalMin: 200,
    normalMax: 900,
    description: 'Essential for nerve and blood cell health',
    conditions: {
      high: [],
      low: ['B12 Deficiency Anemia', 'Neurological Problems', 'Pernicious Anemia']
    }
  },
  iron: {
    id: 'iron',
    name: 'Serum Iron',
    unit: 'μg/dL',
    category: 'Vitamins & Minerals',
    icon: '🔩',
    normalMin: 60,
    normalMax: 170,
    description: 'Iron level for red blood cell production',
    conditions: {
      high: ['Iron Overload', 'Hemochromatosis', 'Liver Disease'],
      low: ['Iron Deficiency Anemia', 'Chronic Blood Loss', 'Malnutrition']
    }
  },
  ferritin: {
    id: 'ferritin',
    name: 'Ferritin',
    unit: 'ng/mL',
    category: 'Vitamins & Minerals',
    icon: '🗝️',
    normalMin: 12,
    normalMax: 300,
    description: 'Iron storage protein in blood',
    conditions: {
      high: ['Iron Overload', 'Inflammation', 'Liver Disease', 'Hemochromatosis'],
      low: ['Iron Deficiency', 'Celiac Disease', 'Restless Leg Syndrome']
    }
  },
  crp: {
    id: 'crp',
    name: 'CRP (C-Reactive Protein)',
    unit: 'mg/L',
    category: 'Inflammation',
    icon: '🔥',
    normalMin: 0,
    normalMax: 10,
    description: 'Marker for inflammation and infection',
    conditions: {
      high: ['Infection', 'Autoimmune Disease', 'Inflammatory Disease', 'Cardiovascular Risk'],
      low: []
    }
  },
  esr: {
    id: 'esr',
    name: 'ESR (Erythrocyte Sedimentation Rate)',
    unit: 'mm/hr',
    category: 'Inflammation',
    icon: '⏱️',
    normalMin: 0,
    normalMax: 20,
    description: 'How fast red blood cells settle — indicates inflammation',
    conditions: {
      high: ['Infection', 'Autoimmune Disease', 'Anemia', 'Cancer'],
      low: []
    }
  }
};

function getTestsByCategory() {
  var categories = {};
  Object.values(LAB_TESTS_DB).forEach(function(test) {
    if (!categories[test.category]) {
      categories[test.category] = [];
    }
    categories[test.category].push(test);
  });
  return categories;
}

function analyzeTest(testId, value) {
  var test = LAB_TESTS_DB[testId];
  if (!test) return null;
  var numVal = parseFloat(value);
  var status = 'normal';
  if (numVal > test.normalMax) status = 'high';
  else if (numVal < test.normalMin) status = 'low';
  var conditions = status !== 'normal' ? test.conditions[status] : [];
  return { test: test, value: numVal, status: status, conditions: conditions, normalRange: test.normalMin + ' – ' + test.normalMax + ' ' + test.unit };
}

function getPossibleConditions(analysisResults) {
  var conditionMap = {};
  analysisResults.forEach(function(result) {
    if (result.status !== 'normal') {
      result.conditions.forEach(function(cond) {
        if (!conditionMap[cond]) {
          conditionMap[cond] = { name: cond, count: 0, tests: [] };
        }
        conditionMap[cond].count++;
        conditionMap[cond].tests.push({ testName: result.test.name, status: result.status });
      });
    }
  });
  return Object.values(conditionMap).sort(function(a, b) { return b.count - a.count; });
}

var CONDITION_SPECIALTY_MAP = {
  'Diabetes': 'Endocrinologist',
  'Pre-Diabetes': 'Endocrinologist',
  'Hypoglycemia': 'Endocrinologist',
  'Hypothyroidism': 'Endocrinologist',
  'Hyperthyroidism': 'Endocrinologist',
  'Hashimoto Thyroiditis': 'Endocrinologist',
  'Graves Disease': 'Endocrinologist',
  'Cushing Syndrome': 'Endocrinologist',
  'Metabolic Syndrome': 'Endocrinologist',
  'Insulinoma': 'Endocrinologist',
  'Adrenal Insufficiency': 'Endocrinologist',
  'Thyroid Nodule': 'Endocrinologist',
  'Thyroiditis': 'Endocrinologist',
  'Anemia': 'Hematologist',
  'Iron Deficiency': 'Hematologist',
  'Iron Deficiency Anemia': 'Hematologist',
  'B12 Deficiency Anemia': 'Hematologist',
  'Pernicious Anemia': 'Hematologist',
  'Polycythemia Vera': 'Hematologist',
  'Polycythemia': 'Hematologist',
  'Leukemia': 'Hematologist',
  'Thrombocytopenia': 'Hematologist',
  'Thrombocytosis': 'Hematologist',
  'Hemolytic Anemia': 'Hematologist',
  'ITP': 'Hematologist',
  'Bone Marrow Disorder': 'Hematologist',
  'Bone Marrow Failure': 'Hematologist',
  'Hemorrhage': 'Hematologist',
  'Chronic Blood Loss': 'Hematologist',
  'Hepatitis': 'Hepatologist',
  'Liver Disease': 'Hepatologist',
  'Fatty Liver': 'Hepatologist',
  'Liver Cirrhosis': 'Hepatologist',
  'Jaundice': 'Hepatologist',
  'Pancreatitis Risk': 'Hepatologist',
  'Celiac Disease': 'Hepatologist',
  'Liver Failure': 'Hepatologist',
  'Iron Overload': 'Hepatologist',
  'Hemochromatosis': 'Hepatologist',
  'Kidney Disease': 'Nephrologist',
  'Chronic Kidney Disease': 'Nephrologist',
  'Atherosclerosis': 'Cardiologist',
  'Heart Disease Risk': 'Cardiologist',
  'Cardiovascular Disease Risk': 'Cardiologist',
  'Heart Failure': 'Cardiologist',
  'Heart Attack': 'Cardiologist',
  'Stroke Risk': 'Cardiologist',
  'Cardiovascular Risk': 'Cardiologist',
  'Hypercholesterolemia': 'Cardiologist',
  'Hypertriglyceridemia': 'Cardiologist',
  'Lung Disease': 'Pulmonologist',
  'COPD': 'Pulmonologist',
  'Neurological Problems': 'Neurologist',
  'Pituitary Disorder': 'Neurologist',
  'Infection': 'General Physician',
  'Severe Infection': 'General Physician',
  'Autoimmune Disease': 'General Physician',
  'Inflammatory Disease': 'General Physician',
  'Inflammation': 'General Physician',
  'Vitamin D Deficiency': 'General Physician',
  'Vitamin D Toxicity': 'General Physician',
  'Hypercalcemia': 'General Physician',
  'Osteomalacia': 'General Physician',
  'Rickets': 'General Physician',
  'Immune Dysfunction': 'General Physician',
  'B12 Deficiency': 'General Physician',
  'Vitamin B12 Deficiency': 'General Physician',
  'Dehydration': 'General Physician',
  'Overhydration': 'General Physician',
  'Malnutrition': 'General Physician',
  'Muscle Wasting': 'General Physician',
  'Muscle Damage': 'General Physician',
  'Medication Side Effects': 'General Physician',
  'Restless Leg Syndrome': 'General Physician',
  'Cancer': 'General Physician',
};