# import json
# import os
# import urllib.request
# import urllib.error

# OPENROUTER_API_KEY = os.getenv('OPENROUTER_API_KEY')
# DEFAULT_OPENROUTER_MODEL = "google/gemini-2.0-flash-exp:free"


# def openrouter_chat(messages, model=DEFAULT_OPENROUTER_MODEL):
#     if not OPENROUTER_API_KEY:
#         raise ValueError('OPENROUTER_API_KEY manquante dans le backend')

#     payload = json.dumps({
#         'model': model,
#         'messages': messages,
#         'temperature': 0.2,
#         'max_tokens': 1200,
#     }).encode('utf-8')

#     request = urllib.request.Request(
#         'https://api.openrouter.ai/v1/chat/completions',
#         data=payload,
#         headers={
#             'Content-Type': 'application/json',
#             'Authorization': f'Bearer {OPENROUTER_API_KEY}',
#         },
#     )

#     try:
#         with urllib.request.urlopen(request, timeout=60) as response:
#             body = response.read().decode('utf-8')
#     except urllib.error.HTTPError as e:
#         error_body = e.read().decode('utf-8')
#         raise RuntimeError(f'OpenRouter HTTP {e.code}: {error_body}')
#     except urllib.error.URLError as e:
#         raise RuntimeError(f'OpenRouter connection error: {e.reason}')

#     data = json.loads(body)
#     if not data.get('choices'):
#         raise RuntimeError('OpenRouter : aucune réponse disponible')

#     choice = data['choices'][0]
#     message = choice.get('message', {})
#     content = message.get('content')

#     if isinstance(content, str):
#         return content

#     if isinstance(content, dict):
#         if 'text' in content and isinstance(content['text'], str):
#             return content['text']
#         return json.dumps(content, ensure_ascii=False)

#     raise RuntimeError('OpenRouter : format de réponse inattendu')




import json
import os
import urllib.request
import urllib.error

OPENROUTER_API_KEY = os.getenv('OPENROUTER_API_KEY')
DEFAULT_OPENROUTER_MODEL = 'meta-llama/llama-3.3-70b-instruct:free'


def openrouter_chat(messages, model=DEFAULT_OPENROUTER_MODEL):
    if not OPENROUTER_API_KEY:
        raise ValueError('OPENROUTER_API_KEY manquante dans le backend')

    payload = json.dumps({
        'model': model,
        'messages': messages,
        'temperature': 0.2,
        'max_tokens': 1200,
    }).encode('utf-8')

    req = urllib.request.Request(
        'https://openrouter.ai/api/v1/chat/completions',
        data=payload,
        headers={
            'Content-Type': 'application/json',
            'Authorization': f'Bearer {OPENROUTER_API_KEY}',
            'HTTP-Referer': 'https://keneya.health',
            'X-Title': 'Kénéya - Santé Maternelle',
        },
    )

    try:
        with urllib.request.urlopen(req, timeout=60) as response:
            body = response.read().decode('utf-8')
    except urllib.error.HTTPError as e:
        error_body = e.read().decode('utf-8')
        raise RuntimeError(f'OpenRouter HTTP {e.code}: {error_body}')
    except urllib.error.URLError as e:
        raise RuntimeError(f'OpenRouter connection error: {e.reason}')

    data = json.loads(body)
    if not data.get('choices'):
        raise RuntimeError('OpenRouter : aucune réponse disponible')

    choice = data['choices'][0]
    message = choice.get('message', {})
    content = message.get('content')

    if isinstance(content, str):
        return content

    if isinstance(content, dict):
        if 'text' in content and isinstance(content['text'], str):
            return content['text']
        return json.dumps(content, ensure_ascii=False)

    raise RuntimeError('OpenRouter : format de réponse inattendu')