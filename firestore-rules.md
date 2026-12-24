# Firestore Rules
```javascript
match /users/{id} {
  allow read: if request.auth.uid == id;
}
