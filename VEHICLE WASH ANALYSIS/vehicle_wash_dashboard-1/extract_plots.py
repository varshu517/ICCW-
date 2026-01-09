import json
import re

nb_path = r"c:/Hydroinformatics/vehicle_wash_dashboard/Copy_of_Final_Analysis_of_Wash_Centre_Survey_Data.ipynb"

try:
    with open(nb_path, 'r', encoding='utf-8') as f:
        nb = json.load(f)

    print(f"Loaded notebook with {len(nb['cells'])} cells.")

    plotting_keywords = ['plt.', 'sns.', 'plot', 'hist', 'scatter', 'bar', 'pie']

    for i, cell in enumerate(nb['cells']):
        if cell['cell_type'] == 'code':
            source = "".join(cell['source'])
            if any(keyword in source for keyword in plotting_keywords):
                print(f"\n--- Cell {i} ---")
                print(source)

except Exception as e:
    print(f"Error: {e}")
