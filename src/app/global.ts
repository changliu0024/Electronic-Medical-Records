/**
 * Because this is an extensive list of global variables, 
 * use the search function to find the variable you are looking for.
 * The variables are organized by categories based on how they are used.
 */

/**
 * Role name constants
 */
export const studentRole: string = 'student';
export const adminRole: string = 'admin';

/**
 * Patient key constants
 */
export const nursingAssessmentsField: string = 'assessments';
export const historyAndPhysicalField: string = 'historyAndPhysical';
export const providerOrdersField: string = 'providerOrders';
export const progressNotesField: string = 'progressNotes';
export const vitalsField: string = 'vitals';

/**
 * Patient sex constants
 */
export const female: string = 'Female';
export const male: string = 'Male';

/**
 * Route constants
 */
export const homePath: string = '';
export const loginPath: string = 'login';
export const forgotPasswordPath: string = 'forgot-password';
export const changePasswordPath: string = 'change-password';
export const patientsPath: string = 'patients';
export const studentsPath: string = 'students';
export const createPatientPath: string = 'create-patient';
export const medicationsPath: string = 'medications';
export const settingsPath: string = 'settings';
export const settingsProfilePath: string = '/settings';
export const settingsGeneralPath: string = 'general';
export const settingsHelpPath: string = 'help';
export const aboutUsPath: string = 'about-us';
export const pageNotFoundPath: string = 'page-not-found';

/**
 * Firestore collection constants
 */
export const patientsCollectionName: string = 'patients';
export const studentPatientsCollectionName: string = 'studentPatients';
export const usersCollectionName: string = 'users';
export const medicationsCollectionName: string = 'medications';
export const developersCollectionName: string = 'developers';

/**
 * Firebase Storage constants
 */
export const aboutUsPicturesPath: string = 'about-us-pictures'

/**
 * Loading error constants
 */
export const profilePicLoadingError: string = 'Error in loading profile picture:';

/**
 * Invalid action error
 */
export const invalidActionErrorSuffix: string = 'is not a valid action!';

/**
 * Valid email constants
 */
export const calvinEmail: string = '@calvin.edu';
export const calvinStudentEmail: string = '@students.calvin.edu';

/**
 * Email error message constants
 */
export const noEmailError: string = 'You must enter an email.';
export const invalidEmailError: string = 'Not a valid email.';

/**
 * Password hint text constants
 */
export const passwordLengthHint: string = 'Password must be between 6 and 32 characters in length.';

/**
 * Password error message constants
 */
export const invalidPasswordError: string = 'Password is incorrect.';
export const noPasswordError: string = 'You must enter a password';
export const passwordInvalidLengthError: string = 'Password must be between 6 and 32 characters in length!';
export const passwordMatchError: string = 'Passwords do not match!';
export const passwordMiscError: string = 'Something went wrong - try again.';
export const notLoggedInError: string = 'You are not currently signed in. Please log out and log back in to try again.';

/**
 * Keyboard key constants
 */
export const returnKeyCode = 13;  // 13 stands for the return key

/**
 * Button label constants
 */
export const cancelButtonLabel: string = 'Cancel';
export const verifyButtonLabel: string = 'Verify';

/**
 * LoginDialog constants
 */
export const verifyTitle: string = 'Verify Identity';
export const verifyPrompt: string = 'Please enter your current password to verify that it is truly you:';

/**
 * Action constants
 */
export const addActionName: string = 'Add';
export const editActionName: string = 'Edit';
export const deleteActionName: string = 'Delete';
export const undoDeleteActionName: string = 'Undo Delete';
export const downloadBarcodeActionName: string = 'Download Barcode';
export const managePatientsActionName: string = 'Manage Patients';

export const addStudentActionName: string = 'Add Student';
export const updateStudentInfoActionName: string = 'Update Student Info';
export const removeStudentActionName: string = 'Remove Student';

export const viewNoteActionName: string = 'View Note'

/**
 * QR code constants
 */
export const qrCodeSuffix: string = '.png';

/**
 * Barcode constants
 */
export const barcodeSuffix: string = '_barcode.png';
export const barcodePDFName: string = 'barcodes.pdf';
export const barcodeDownloadError: string = 'Error: unable to download barcode!';

/**
 * Time constants
 */
export const twoDigitConfig: string = '2-digit';

export const hour24TimeConfig: object = {
  hour12: false,
  hour: twoDigitConfig,
  minute: twoDigitConfig,
}

export const datetimeInputConfig: object = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  weekday:"long",
  hour: '2-digit', 
  hour12: false, 
  minute:'2-digit'
}

// Enables 24-hour time and removes seconds from toLocaleString()
export const hour24DateOptions: object = {
  hour12: false,
  year: twoDigitConfig,
  month: twoDigitConfig,
  day: twoDigitConfig,
  hour: twoDigitConfig, 
  minute: twoDigitConfig,
}

/**
 * FormOption constants
 */
export const scheduledOption: string = 'Scheduled';
export const prnOption: string = 'PRN';