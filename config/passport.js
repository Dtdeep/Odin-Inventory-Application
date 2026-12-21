import { Strategy as LocalStrategy } from "passport-local";
import pool from "../db/pool.js";
import passport from "passport";
import bcrypt from "bcryptjs";
import {findUserById, findUserByEmail} from "../db/userQueries.js";
const verifyCallBack = async (username, password, done) => {
  try {
    const user = await findUserByEmail(username);
    const match = bcrypt.compare(password, user.phashword);
    if (match) {
      console.log("Welcome");
      done(null, user);
    } else {
      done(null, false);
    }
  } catch (error) {
    done(error);
  }
};
const strategy = new LocalStrategy(verifyCallBack);

passport.use(strategy);

passport.serializeUser((user, done) => {
  done(user.user_id);
});

passport.deserializeUser(async (userId, done) => {
  try {
    const user = await findUserById(userId);
    done(null, user || null);

  } catch (error) {
    done(error);
  }
});

// 

//wala pa nahuman I complete sa deserializeUser and check if mugana naba. sa Category route pag butang og "You are authenticated {username}"
