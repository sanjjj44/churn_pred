import pandas as pd
import os

d = 'e:/PROJECTS/churn_pred/data'
for f in os.listdir(d):
    if f.endswith('.csv') or f.endswith('.xlsx'):
        try:
            if f.endswith('.csv'):
                df = pd.read_csv(os.path.join(d, f), nrows=0)
            else:
                df = pd.read_excel(os.path.join(d, f), nrows=0)
            print(f, df.columns.tolist())
        except Exception as e:
            print(f, "Error:", e)
