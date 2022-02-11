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
  functions.logger.info(context)

  if (!context.auth) {
    throw new functions.https.HttpsError(
        "unauthenticated",
        "only authenticated users can create users"
    );
  }
  // Assume an object of User type was passed as data
  if (data.user) {
    // Create the user's account
    admin.auth().createUser({
      uid: data.user.id,
      email: data.user.email,
      password: data.user.id,
      displayName: data.user.firstName + " " + data.user.lastName,
      disabled: false,
    }).then((userRecord) => {
    // Create the user document
      admin.firestore().collection("users").doc(data.user.id).set({
        email: data.user.emaiyl,
        firstName: data.user.firstName,
        lastName: data.user.lastName,
        patientIds: [],
        role: data.user.role,
      });
    }).catch((error) => {
      console.log("Error creating new user:", error);
    });
  }
});

// Trigger for user account deletion - deletes the user's document
exports.userDeleted = functions.auth.user().onDelete((user) => {
  admin.firestore().collection("user").doc(user.uid).delete();
});
