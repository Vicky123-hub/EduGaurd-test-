import pandas as pd
from typing import List, Dict

def parse_csv(file_path: str) -> List[Dict]:
    df = pd.read_csv(file_path)
    return df.to_dict(orient='records')
