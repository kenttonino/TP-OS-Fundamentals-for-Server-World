import { BLUE, RESET } from "./ascii.js"

export default class Logger {
  static info(message) {
    console.log(`${BLUE}[ info ]${RESET} ${message}`);
  }
}
