# API Contract

P0 APIs use a small envelope so frontend and backend handle success and error states consistently.

## Success

```json
{
  "success": true,
  "data": {},
  "message": null
}
```

## Error

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "사용자에게 보여줄 메시지",
    "details": null
  }
}
```

`message` is nullable for success responses. Error `details` is reserved for validation or debugging metadata and should not be required by the UI.
