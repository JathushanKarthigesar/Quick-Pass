import requests
from requests.structures import CaseInsensitiveDict
import json

# getting token to use for future requests 
url = 'http://localhost:5000/v1/auth/login'
payload = {
    'username' : 'admin',
    'password' : '12345'
}

response = requests.post(url=url, json=payload)
authtoken = response.json().get('token')


# doing a post on the reports endpoint
url = 'http://localhost:5000/v1/reports/'
headers = CaseInsensitiveDict()
headers["Accept"] = "application/json"
headers["token"] = 'Bearer {}'.format(authtoken)
payload = {
    "type": "raspberry pi test",
    "message": "this is a report sent remotely from the raspberry pi. This report is sent with medium severity",
    "severity":"Medium"
}
response = requests.post(url, json=payload, headers=headers)
print(response.text)

# doing a get request on the system variables endpoint
url = 'http://localhost:5000/v1/system-parameters'
headers = CaseInsensitiveDict()
headers["Accept"] = "application/json"
headers["token"] = 'Bearer {}'.format(authtoken)

response = requests.get(url, headers=headers)
jsonDatas = response.json()
for jsonData in jsonDatas:
    print(jsonData.get('parameterName'))



