import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
// import {User} from "../../src/app/interface/user.model";

// // Start writing Firebase Functions
// // https://firebase.google.com/docs/functions/typescript
//
// export const helloWorld = functions.https.onRequest((request, response) => {
//   functions.logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

admin.initializeApp();

// Creates user account and corresponding document in Firestore
exports.createUser = functions.https.onCall((data, context) => {
  // Check if caller is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError(
        "unauthenticated",
        "only authenticated users can create users"
    );
  }

  // Check if there is a user object on the data instance
  if (!data || !("user" in data)) {
    functions.logger.error("No user data provided in function call!");
    throw new functions.https.HttpsError(
        "invalid-argument",
        "The function must be called with one argument 'user'" +
        " containing the User to add."
    );
  }

  // Create the user's account
  functions.logger.info("Creating account for", data.user);
  const user = data.user;
  return admin.auth().createUser({
    uid: user.id,
    email: user.email,
    password: user.email.split("@")[0] + user.id,
    displayName: user.firstName + " " + user.lastName,
    disabled: false,
  }).then((userRecord) => {
    return userRecord;
  }).catch((error) => {
    return {error: error};
  });
});

// Deletes user account in Firestore
exports.deleteUser = functions.https.onCall((data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError(
        "unauthenticated",
        "only authenticated users can delete users"
    );
  }

  // Assume a user's id (string) was passed as data
  if (data.id) {
    functions.logger.info("Deleting account for", data.id);
    admin.auth().deleteUser(data.id)
        .then(() => {
          console.log("Successfully deleted user", data.id);
        }).catch((error) => {
          console.log("Error deleting user:", error);
        });
  }
});


// Trigger for user account deletion - deletes the user's document
exports.userDeleted = functions.auth.user().onDelete((user) => {
  functions.logger.info("Deleting document for", user);
  return admin.firestore().collection("users").doc(user.uid).delete();
});
