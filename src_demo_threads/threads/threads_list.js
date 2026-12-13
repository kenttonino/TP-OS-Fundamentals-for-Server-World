import fs from "node:fs";
import Logger from "../../utils/logger.js"

export default function threads_list() {
  return fs.readdirSync(`/proc/${process.pid}/task`).flatMap((taskId) => {
    try {
      const name = fs.readFileSync(`/proc/${process.pid}/task/${taskId}/comm`, 'utf8').trim();
      const stat = fs.readFileSync(`/proc/${process.pid}/task/${taskId}/stat`, 'utf8');
      const state = stat.slice(stat.lastIndexOf(')') + 2).split(' ')[0];
      return [{ taskId: Number(taskId), name, state}];
    } catch (error) {
      Logger.error(error.message);
      return [];
    }
  })
}
