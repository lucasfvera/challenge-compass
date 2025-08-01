## Components Directory Structure

I would usually try to use an Atomic design approach for the components directory but since we are using another approach I kept it as is.\
Ideally things like Modal would be an Atom or a low-level Molecule, while implementation built on top of that like CalendarModal or ErrorModal would be Organisms or more complex Molecules.



## Future Improvements

- In the Calendar, we shouldn't let the user book a visit if the date has passed.
- We should add proper actions to the error handlers to retry the request.
- We should add the state to the URL to show, for instance, the selected card


## Tests

I didn't add tests to the application because one of the requirements was to avoid installing new libraries.

To add tests I needed to install Vitest which was discouraged.