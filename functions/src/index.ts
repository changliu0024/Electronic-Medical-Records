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
// exports.createUser = functions.https.onCall((data, context) => {
//   if (!context.auth) {
//     throw new functions.https.HttpsError(
//         "unauthenticated",
//         "only authenticated users can create users"
//     );
//   }

//   // Assume an object of User type was passed as data
//   if (data.user) {
//     // Create the user's account
//     functions.logger.info("Creating account for", data.user);
//     admin.auth().createUser({
//       uid: data.user.id,
//       email: data.user.email,
//       password: data.user.email.split("@")[0] + data.user.id,
//       displayName: data.user.firstName + " " + data.user.lastName,
//       disabled: false,
//     }).then((userRecord) => {
//     // Create the user document
//       functions.logger.info("Creating document for", data.user);
//       admin.firestore().collection("users").doc(data.user.id).set({
//         email: data.user.email,
//         firstName: data.user.firstName,
//         lastName: data.user.lastName,
//         patientIds: [],
//         role: data.user.role,
//       });
//     }).catch((error) => {
//       console.log("Error creating new user:", error);
//     });
//   }
// });

exports.createUser = functions.https.onCall((data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError(
        "unauthenticated",
        "only authenticated users can create users"
    );
  }

  // Assume an object of User type was passed as data
  if (data.user) {
    // Create the user's document
    functions.logger.info("Creating document for", data.user);
    admin.firestore().collection("users").doc(data.user.id).set({
      email: data.user.email,
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      patientIds: [],
      role: data.user.role,
    }).catch((error) => {
      console.error("Error creating new user document:", error);
    });

    // Create the user's account
    functions.logger.info("Creating account for", data.user);
    admin.auth().createUser({
      uid: data.user.id,
      email: data.user.email,
      password: data.user.email.split("@")[0] + data.user.id,
      displayName: data.user.firstName + " " + data.user.lastName,
      disabled: false,
    }).catch((error) => {
      console.log("Error creating new user account:", error);
    });
  }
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
