// India's states and union territories, as the server spells them (yulo_backend
// server/config/invoice.config.js INDIAN_STATES). The server sends the list with the form; this
// is only the fallback while an older server is still live.
export const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra",
  "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim",
  "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

/** The server's list, alphabetical (it sends them in GST-code order). */
export const stateOptions = (fromServer) => [...(fromServer?.length ? fromServer : INDIAN_STATES)].sort((a, b) => a.localeCompare(b));
