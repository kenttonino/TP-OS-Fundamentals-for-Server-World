import { BLUE, RED, GREEN, RESET } from "./ascii.js"

export default class Logger {
  static info(message) {
    console.log(`${BLUE}[ info ]${RESET} ${message}`);
  }

  static error(message) {
    console.log(`${RED}[ error ]${RESET} ${message}`);
  }

  static route(method, endpoint) {
    console.log(`${GREEN}[ route ]${RESET} ${method} - ${endpoint}`)
  }
}
