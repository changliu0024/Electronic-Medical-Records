/**
 * Because this is an extensive list of global variables,
 * use the search function to find the variable you are looking for.
 * The variables are organized by categories based on how they are used.
 *
 * All variable names are named using the following format:
 *      CATEGORY_ITEM
 *
 * For example, the "admin" role would be labeled
 *      ROLE_ADMIN
 * since ROLE describes the category and ADMIN describes the specific role label.
 */

/**
 * Role name constants
 */
export const ROLE_STUDENT: string = 'student';
export const ROLE_ADMIN: string = 'admin';

/**
 * Patient key constants
 */
export const NURSING_ASSESSMENTS_FIELD: string = 'assessments';
export const HISTORY_AND_PHYSICAL_FIELD: string = 'historyAndPhysical';
export const SCHEDULED_ORDERS_FIELD: string = 'scheduledOrders';
export const PRN_ORDERS_FIELD: string = 'prnOrders';
export const PROGRESS_NOTES_FIELD: string = 'progressNotes';
export const VITALS_FIELD: string = 'vitals';

/**
 * Patient sex constants
 */
export const FEMALE: string = 'Female';
export const MALE: string = 'Male';

/**
 * Route constants
 */
export const PATH_HOME: string = '';
export const PATH_LOGIN: string = 'login';
export const PATH_FORGOT_PASSWORD: string = 'forgot-password';
export const PATH_CHANGE_PASSWORD: string = 'change-password';
export const PATH_PATIENTS: string = 'patients';
export const PATH_STUDENTS: string = 'students';
export const PATH_CREATE_PATIENT: string = 'create-patient';
export const PATH_MEDICATIONS: string = 'medications';
export const PATH_SETTINGS: string = 'settings';
export const PATH_SETTINGS_PROFILE: string = '/settings';
export const PATH_SETTINGS_GENERAL: string = 'general';
export const PATH_SETTINGS_HELP: string = 'help';
export const PATH_ABOUT_US: string = 'about-us';
export const PATH_PAGE_NOT_FOUND: string = 'page-not-found';

/**
 * Firestore collection constants
 */
export const COLLECTION_PATIENTS: string = 'patients';
export const COLLECTION_STUDENT_PATIENTS: string = 'studentPatients';
export const COLLECTION_USERS: string = 'users';
export const COLLECTION_MEDICATIONS: string = 'medications';
export const COLLECTION_DEVELOPERS: string = 'developers';

/**
 * Firebase Storage constants
 */
export const aboutUsPicturesPath: string = 'about-us-pictures';

/**
 * Loading error constants
 */
export const ERROR_PROFILE_PIC_LOADING: string = 'Error in loading profile picture:';

/**
 * Invalid action error
 */
export const invalidActionErrorSuffix: string = 'is not a valid action!';

/**
 * Valid email constants
 */
export const CALVIN_EMAIL_SUFFIX: string = '@calvin.edu';
export const CALVIN_STUDENT_EMAIL_SUFFIX: string = '@students.calvin.edu';

/**
 * Email error message constants
 */
export const ERROR_NO_EMAIL: string = 'You must enter an email.';
export const ERROR_INVALID_EMAIL: string = 'Not a valid email.';

/**
 * Password hint text constants
 */
export const HINT_PASSWORD_LENGTH: string = 'Password must be between 6 and 32 characters in length.';

/**
 * Password error message constants
 */
export const ERROR_NO_PASSWORD: string = 'You must enter a password';
export const ERROR_INVALID_PASSWORD: string = 'Password is incorrect.';
export const ERROR_PASSWORD_INVALID_LENGTH: string = 'Password must be between 6 and 32 characters in length!';
export const ERROR_PASSWORD_MATCH: string = 'Passwords do not match!';
export const ERROR_PASSWORD_MISC: string = 'Something went wrong - try again.';
export const ERROR_NOT_LOGGED_IN: string =
  'You are not currently signed in. Please log out and log back in to try again.';

/**
 * Keyboard key constants
 */
export const KEY_CODE_RETURN = 13; // 13 stands for the return key

/**
 * Button label constants
 */
export const BUTTON_LABEL_CANCEL: string = 'Cancel';
export const BUTTON_LABEL_VERIFY: string = 'Verify';

/**
 * LoginDialog constants
 */
export const verifyTitle: string = 'Verify Identity';
export const verifyPrompt: string = 'Please enter your current password to verify that it is truly you:';

/**
 * Action constants
 */
export const ACTION_ADD: string = 'Add';
export const ACTION_EDIT: string = 'Edit';
export const ACTION_DELETE: string = 'Delete';
export const ACTION_UNDO_DELETE: string = 'Undo Delete';
export const ACTION_DOWNLOAD_BARCODE: string = 'Download Barcode';
export const ACTION_MANAGE_PATIENTS: string = 'Manage Patients';

export const ACTION_ADD_STUDENT: string = 'Add Student';
export const ACTION_UPDATE_STUDENT_INFO: string = 'Update Student Info';
export const ACTION_REMOVE_STUDENT: string = 'Remove Student';

export const ACTION_VIEW_NOTE: string = 'View Note';

/**
 * QR code constants
 */
export const QR_CODE_SUFFIX: string = '.png';

/**
 * Barcode constants
 */
export const BARCODE_SUFFIX: string = '_barcode.png';
export const BARCODE_PDF_NAME: string = 'barcodes.pdf';
export const BARCODE_ERROR_DOWNLOAD: string = 'Error: unable to download barcode!';

/**
 * Time constants
 */
export const TWO_DIGIT_CONFIG: string = '2-digit';

export const HOUR24_TIME_CONFIG: object = {
  hour12: false,
  hour: TWO_DIGIT_CONFIG,
  minute: TWO_DIGIT_CONFIG,
};

export const DATETIME_INPUT_CONFIG: object = {
  hour12: false,
  month: TWO_DIGIT_CONFIG,
  day: TWO_DIGIT_CONFIG,
  year: 'numeric',
  hour: TWO_DIGIT_CONFIG,
  minute: TWO_DIGIT_CONFIG,
};

// Enables 24-hour time and removes seconds from toLocaleString()
export const HOUR24_DATE_CONFIG: object = {
  hour12: false,
  year: TWO_DIGIT_CONFIG,
  month: TWO_DIGIT_CONFIG,
  day: TWO_DIGIT_CONFIG,
  hour: TWO_DIGIT_CONFIG,
  minute: TWO_DIGIT_CONFIG,
};

/**
 * FormOption constants
 */
export const scheduledOption: string = 'Scheduled';
export const prnOption: string = 'PRN';

/**
 * Severity constants
 */
export const SUCCESS: string = 'success';
export const INFO: string = 'info';
export const WARN: string = 'warn';
export const ERROR: string = 'error';
