/**
 * Used to represent a developer on the Calvin EMR Development Team.
 * Mostly used to render the About page dynamically by pulling developer
 * information from Firestore.
 */
export interface Developer {
  /**
   * The developer's first name.
   */
  firstName: string;

  /**
   * The developer's last name.
   */
  lastName: string;

  /**
   * The name of the developer's image stored in the assets/dev-images folder.
   */
  imageName: string;

  /**
   * The URL of the developer's social media/contact information page.
   */
  contactLink: string;

  /**
   * Whether the developer has a LinkedIn account or not.
   */
  hasLinkedIn: boolean;

  /**
   * The developer's graduation date.
   */
  graduation?: Date;

  /**
   * Array that stores all of the developer's degree information.
   */
  degreeInfo: string[];

  /**
   * A description of the developer's hobbies.
   */
  hobby: string;
}
