# Odin-Inventory-Application

"/category" Shows all cat patterns and clicking a pattern will redirect to
"/category/:catpattern" shows all the cats in this category. Update and delete button should be shown here via triple dot button and clicking that creates a modal that redirects them to get update, while deleting sends a confirmation button and when clicked sends a post request to delete and redirect to home.
"/category/:catpattern/edit" .patch()
"/category/:catpattern" .delete()
"/category/create"

"cat?catid=catid" shows the specific cat's details and all their childrens. Update and delete button should be shown here via triple dot button and clicking that creates a modal that redirects them to get update, while deleting sends a confirmation button and when clicked sends a post request to delete and redirect to home.
"cat/create"
"cat/:catid/update"
"cat/:catid/delete"

## Implementing user account with authentication

"/sign-up" get and post
do this first. The sign up form should have the following fields:

1. firstName
2. secondName
3. email (which will be used as username)
4. password
5. confirm password

install and set up the express sessions, cookies and stuff.
use custom validator for the both password
and use native validations for 1-3

freshly created users should have their membershipStatus set to viewer.

bcrypt the password

"/log-in" get and post
successful log-in goes to "/category"

creating a new category now links that category to a user and adds the timestamp with this pattern "MONTHWORD DAY YEAR 00:00 AM/PM"

same for cats and make sure to take note that personality is changed to cat_description and isAlive to is_alive. changed sex data type to cat_sex enum which is only 'male', 'female' or null

\\\\\\\

"/become-member" get and post
this should only be a page where they input a secret passcode and submit it. If the secret passcode is correct then change the user's membership_status to "member"

"/become-admin" get and post
same as above, but this changes the user's membership_status to "admin"

Improve the design. for now the image should be a design included in the design with a placeholder.

viewer should only be able to see the cats and categories, they cannot see who created the cats or category. They cannot create cats or category

member should be able to see everything and able to create a cat and category and edit what they created only. If they didnt create it, they cannot edit or delete it except if they are admin.

admin can do everything + delete a category or cat.

continue doing the specification based on the odin project

I think i need two different authMiddleware one for deleting since it uses body() and one for updating since it uses params()
