# PawMatch-FrontEnd

All pets are loaded from the backend. If the backend is unavailable, the pet
pages show an error message instead.

## New pet notifications

The first successful pet-list load on a browser establishes the existing pets
as a baseline. Pets added afterward appear in Notifications and are marked as
seen when that page is opened; they will not appear on the next visit. This
state is stored in the browser, so clearing site data resets the baseline.

## Google sign-in

The welcome page uses Google Identity Services and sends the returned ID-token credential to `POST /api/auth/google`. Configure these Vite variables in local development and Netlify:

```text
VITE_GOOGLE_CLIENT_ID=your-google-oauth-web-client-id.apps.googleusercontent.com
VITE_API_BASE_URL=http://localhost:4000/api
```

The backend must verify the credential with Google's token verifier, create or find the user, and return the existing PawMatch JWT in `{ token, user }`. Add `https://findpawmatch.netlify.app` and local development origins to the Google OAuth web client's authorized JavaScript origins.
