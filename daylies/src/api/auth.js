

const USERS_KEY = "daylies_users";
const SESSION_KEY = "daylies_session";

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));


const withoutPassword = ({ password, ...user }) => user;

export const getSessionUser = () => read(SESSION_KEY, null);

export const register = ({ name, email, password }) => {
  const users = read(USERS_KEY, []);
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some((u) => u.email === normalizedEmail)) {
    throw new Error("Користувач з таким email вже існує");
  }

  const newUser = {
    id: Date.now(),
    name: name.trim(),
    email: normalizedEmail,
    password,
    avatar: null,
  };

  write(USERS_KEY, [...users, newUser]);

  const user = withoutPassword(newUser);
  write(SESSION_KEY, user);
  return user;
};

export const login = ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const found = read(USERS_KEY, []).find(
    (u) => u.email === normalizedEmail && u.password === password,
  );

  if (!found) {
    throw new Error("Невірний email або пароль");
  }

  const user = withoutPassword(found);
  write(SESSION_KEY, user);
  return user;
};

export const logout = () => localStorage.removeItem(SESSION_KEY);
