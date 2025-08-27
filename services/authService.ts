import type { User, Course } from '../types';
import { INITIAL_SKY_CREDITS } from '../constants';

const USERS_KEY = 'aviation_master_users';
const CURRENT_USER_KEY = 'aviation_master_currentUser';

// Helper to get all users from localStorage
const getUsers = (): User[] => {
    const usersJson = localStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
};

// Helper to save all users to localStorage
const saveUsers = (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

/**
 * Registers a new user.
 * @param username The username for the new user.
 * @param password The password for the new user.
 * @returns The newly created user object.
 * @throws An error if the username already exists.
 */
export const register = (username: string, password: string): User => {
    const users = getUsers();
    const existingUser = users.find(u => u.username.toLowerCase() === username.toLowerCase());

    if (existingUser) {
        throw new Error('Username already exists. Please choose another one.');
    }

    const newUser: User = {
        username,
        password, // In a real app, this would be hashed.
        skyCredits: INITIAL_SKY_CREDITS,
        purchasedCourses: [],
    };

    users.push(newUser);
    saveUsers(users);
    
    return newUser;
};

/**
 * Logs in a user.
 * @param username The user's username.
 * @param password The user's password.
 * @returns The logged-in user object.
 * @throws An error if login fails.
 */
export const login = (username: string, password: string): User => {
    const users = getUsers();
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());

    if (user && user.password === password) {
        localStorage.setItem(CURRENT_USER_KEY, username);
        return user;
    }

    throw new Error('Invalid username or password.');
};

/**
 * Logs out the current user.
 */
export const logout = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
};

/**
 * Gets the currently logged-in user.
 * @returns The current user object or null if not logged in.
 */
export const getCurrentUser = (): User | null => {
    const username = localStorage.getItem(CURRENT_USER_KEY);
    if (!username) {
        return null;
    }
    const users = getUsers();
    return users.find(u => u.username === username) || null;
};

/**
 * Updates the SkyCredits for a specific user.
 * @param username The username of the user to update.
 * @param newCredits The new SkyCredits balance.
 * @returns The updated user object.
 */
export const updateUserCredits = (username: string, newCredits: number): User | null => {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.username === username);

    if (userIndex !== -1) {
        users[userIndex].skyCredits = newCredits;
        saveUsers(users);
        return users[userIndex];
    }
    return null;
};

/**
 * Purchases a course for a user.
 * @param username The username of the user.
 * @param courseId The ID of the course to purchase.
 * @param cost The cost of the course.
 * @returns The updated user object or null if purchase fails.
 */
export const purchaseCourse = (username: string, courseId: string, cost: number): User | null => {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.username === username);

    if (userIndex !== -1) {
        const user = users[userIndex];
        if (user.skyCredits >= cost && !user.purchasedCourses.includes(courseId)) {
            user.skyCredits -= cost;
            user.purchasedCourses.push(courseId);
            users[userIndex] = user;
            saveUsers(users);
            return user;
        }
    }
    return null;
};