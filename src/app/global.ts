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
export const ROLE_STUDENT = 'student';
export const ROLE_ADMIN = 'admin';

/**
 * Patient key constants
 */
export const NURSING_ASSESSMENTS_FIELD = 'assessments';
export const HISTORY_AND_PHYSICAL_FIELD = 'historyAndPhysical';
export const NURSING_ORDERS_FIELD = 'nursingOrders';
export const PROVIDER_ORDERS_FIELD = 'providerOrders';
export const PRN_ORDERS_FIELD = 'prnOrders';
export const PROGRESS_NOTES_FIELD = 'progressNotes';
export const VITALS_FIELD = 'vitals';

/**
 * Patient sex constants
 */
export const FEMALE = 'Female';
export const MALE = 'Male';

/**
 * Route constants
 */
export const PATH_HOME = '';
export const PATH_ABOUT_US = 'about-us';
export const PATH_PAGE_NOT_FOUND = 'page-not-found';

/**
 * Firestore collection constants
 */
export const COLLECTION_PATIENTS = 'patients';
export const COLLECTION_STUDENT_PATIENTS = 'studentPatients';
export const COLLECTION_USERS = 'users';
export const COLLECTION_MEDICATIONS = 'medications';
export const COLLECTION_DEVELOPERS = 'developers';

/**
 * Firebase Storage constants
 */
export const aboutUsPicturesPath = 'about-us-pictures';

/**
 * Loading error constants
 */
export const ERROR_PROFILE_PIC_LOADING = 'Unable to load profile picture';

/**
 * Invalid action error
 */
export const invalidActionErrorSuffix = 'is not a valid action!';

/**
 * Valid email constants
 */
export const CALVIN_EMAIL_SUFFIX = '@calvin.edu';
export const CALVIN_STUDENT_EMAIL_SUFFIX = '@students.calvin.edu';

/**
 * Email error message constants
 */
export const ERROR_NO_EMAIL = 'You must enter an email.';
export const ERROR_INVALID_EMAIL = 'Not a valid email.';

/**
 * Password hint text constants
 */
export const HINT_PASSWORD_LENGTH = 'Password must be between 6 and 32 characters in length.';

/**
 * Password error message constants
 */
export const ERROR_NO_PASSWORD = 'You must enter a password';
export const ERROR_INVALID_PASSWORD = 'Password is incorrect.';
export const ERROR_PASSWORD_INVALID_LENGTH =
  'Password must be between 6 and 32 characters in length!';
export const ERROR_PASSWORD_MATCH = 'Passwords do not match!';
export const ERROR_PASSWORD_MISC = 'Something went wrong - try again.';
export const ERROR_NOT_LOGGED_IN =
  'You are not currently signed in. Please log out and log back in to try again.';

/**
 * Keyboard key constants
 */
export const KEY_CODE_RETURN = 13; // 13 stands for the return key

/**
 * Button label constants
 */
export const BUTTON_LABEL_CANCEL = 'Cancel';
export const BUTTON_LABEL_VERIFY = 'Verify';

/**
 * Action constants
 */
export const ACTION_ADD = 'Add';
export const ACTION_EDIT = 'Edit';
export const ACTION_DELETE = 'Delete';
export const ACTION_UNDO_DELETE = 'Undo Delete';
export const ACTION_DOWNLOAD_BARCODE = 'Download Barcode';
export const ACTION_MANAGE_PATIENTS = 'Manage Patients';

export const ACTION_ADD_STUDENT = 'Add Student';
export const ACTION_UPDATE_STUDENT_INFO = 'Update Student Info';
export const ACTION_REMOVE_STUDENT = 'Remove Student';

export const ACTION_VIEW_NOTE = 'View Note';

/**
 * QR code constants
 */
export const QR_CODE_SUFFIX = '.png';

/**
 * Barcode constants
 */
export const BARCODE_SUFFIX = '_barcode.png';
export const BARCODE_PDF_NAME = 'barcodes.pdf';
export const BARCODE_ERROR_DOWNLOAD = 'Error: unable to download barcode!';

/**
 * Time constants
 */
export const TWO_DIGIT_CONFIG = '2-digit';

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
export const scheduledOption = 'Scheduled';
export const prnOption = 'PRN';

/**
 * Severity constants
 */
export const SUCCESS = 'success';
export const INFO = 'info';
export const WARN = 'warn';
export const ERROR = 'error';
