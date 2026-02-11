import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const taskMap = new Map();

showMenu();

function showMenu() {
  console.log(`
1. Add Task
2. Remove Task
3. View Task
4. Update Task
5. Exit
  `);

  rl.question("Choose an option: ", option);
}

function option(opt) {
  switch (opt) {

    
    case "1":
      rl.question("Enter Task Name: ", (taskIdInput) => {
      rl.question("Enter subject: ", (subject) => {
        rl.question("Enter Due date: ", (date) => {
          rl.question("Enter Status: ", (status) => {

              if (subject && date && status) {
                const taskId = Number(taskIdInput) || taskMap.size + 1;

                taskMap.set(taskId, {
                  subject,
                  date,
                  status
                });

                console.log(`Task added: [${taskId}] ${subject} by ${date}`);
              } else {
                console.log("Please enter valid book details");
              }

              showMenu();
            });
          });
        });
      });
      break;

    
    case "2":
      rl.question("Enter the Task ID to delete: ", (taskId) => {
        const id = Number(taskId);

        if (taskMap.has(id)) {
          taskMap.delete(id);
          console.log(`Task [${id}] deleted`);
        } else {
          console.log("Task not found");
        }
        showMenu();
      });
      break;





    // view
    case "3":
      if (taskMap.size > 0) {
        console.log("Task are:");
        for (const [id, task] of taskMap) {
          console.log(
            `[${id}] Subject: ${task.subject}, Due date: ${task.date}, Status: ${task.status}`
          );
        }
      } else {
        console.log("No task added");
      }
      showMenu();
      break;


      
      
      case "4":
  rl.question("Enter the Task ID to update: ", (taskId) => {
    const id = Number(taskId);

    if (!taskMap.has(id)) {
      console.log("Invalid Task ID");
      showMenu();
      return;
    }

    const task = taskMap.get(id);

    rl.question(`Enter new Subject (${task.subject}): `, (subject) => {
      rl.question(`Enter new Date (${task.date}): `, (date) => {
        rl.question(`Enter new Status (${task.status}): `, (status) => {

          taskMap.set(id, {
            subject: subject || task.subject,
            date: date || task.date,
            status: status || task.status
          });

          console.log(`Task [${id}] updated successfully`);
          showMenu();
        });
      });
    });
  });
  break;


    
    case "5":
      console.log("Exiting book manager");
      rl.close();
      break;

    default:
      console.log("Invalid option");
      showMenu();
  }
}







