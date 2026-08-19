import requests
from docx import Document
import time

# 1. Create a dummy document
doc = Document()
doc.add_heading('Test Document', 0)
doc.add_paragraph('This is a simple paragraph for testing the readability engine. It should score relatively well.')
doc.add_paragraph('However, the subsequent overarching architectural implementations rely heavily on synchronous, multifaceted polymorphic behavior which obfuscates the underlying computational paradigms.')
doc.save('test_upload.docx')

print("Created test_upload.docx")

# 2. Upload to the API
url = 'http://localhost:8000/api/v1/upload'
files = {'file': open('test_upload.docx', 'rb')}
response = requests.post(url, files=files)

print("Upload response:", response.status_code, response.text)

if response.status_code == 200:
    task_id = response.json().get('task_id')
    
    # 3. Poll for status/report
    report_url = f'http://localhost:8000/api/v1/report/{task_id}'
    for _ in range(10):
        time.sleep(1)
        res = requests.get(report_url)
        print("Report check:", res.status_code, res.text)
        if res.status_code == 200 and 'status' not in res.json():
            print("Report generated successfully!")
            break
        elif res.status_code == 200 and res.json().get('status') == 'failed':
            print("Report generation failed.")
            break
