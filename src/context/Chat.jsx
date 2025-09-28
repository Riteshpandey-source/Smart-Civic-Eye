{
  "name": "Chat",
  "type": "object",
  "properties": {
    "issue_id": {
      "type": "string",
      "description": "Related issue ID"
    },
    "sender_id": {
      "type": "string",
      "description": "User ID of message sender"
    },
    "message": {
      "type": "string",
      "description": "Chat message content"
    },
    "sender_type": {
      "type": "string",
      "enum": [
        "citizen",
        "admin"
      ],
      "description": "Type of sender"
    },
    "is_read": {
      "type": "boolean",
      "default": false,
      "description": "Whether message has been read"
    }
  },
  "required": [
    "issue_id",
    "sender_id",
    "message",
    "sender_type"
  ]
}