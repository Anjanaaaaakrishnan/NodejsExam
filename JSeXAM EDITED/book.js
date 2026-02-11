import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const taskMap = new Map();

showMenu();

function showMenu() {
  console.log(`
1. Add Patient
2. Remove Details
3. View Patient Details
4. Update Details
5. Exit
  `);

  rl.question("Choose an option: ", option);
}

function option(opt) {
  switch (opt) {

    // add book
    case "1":
      rl.question("Enter id: ", (pIdInput) => {
rl.question("Enter Patient Name: ", (pname) => {
      rl.question("Enter Doctor Name: ", (dname) => {
        rl.question("Enter Appointment Date: ", (date) => {
          rl.question("Enter Time: ", (time) => {

              if (dname && date && time) {
                const pId = Number(pIdInput) || taskMap.size + 1;

                taskMap.set(pId, {
                  pname,
                  dname,
                  date,
                  time
                });

                console.log(`Details added: [${pId}] ${pname} ${dname} ${date}`);
              } else {
                console.log("Please enter correct details");
              }

              showMenu();
            });
            });
          });
        });
      });
      break;

    // remove
    case "2":
      rl.question("Enter the Task ID to delete: ", (pId) => {
        const id = Number(pId);

        if (taskMap.has(id)) {
          taskMap.delete(id);
          console.log(`Details [${id}] deleted`);
        } else {
          console.log("Details not found");
        }
        showMenu();
      });
      break;





    // view
    case "3":
      if (taskMap.size > 0) {
        console.log("Details are:");
        for (const [id, data] of taskMap) {
          console.log(
            `[${id}] Patient Name:${data.pname}, Doctor Name: ${data.dname}, date: ${data.date}, Time: ${data.time}`
          );
        }
      } else {
        console.log("No task added");
      }
      showMenu();
      break;


      //updae
      
      case "4":
  rl.question("Enter the Task ID to update: ", (taskId) => {
    const id = Number(taskId);

    if (!taskMap.has(id)) {
      console.log("Invalid Task ID");
      showMenu();
      return;
    }

    const data = taskMap.get(id);

    rl.question(`Enter new Patient Name (${data.pname}): `, (pname) => {
      rl.question(`Enter new Doctor Name (${data.dname}): `, (dname) => {
      rl.question(`Enter new Date (${data.date}): `, (date) => {
        rl.question(`Enter new Time (${data.time}): `, (time) => {

          taskMap.set(id, {
            pname:pname||data.pname,
            dname: dname || data.dname,
            date: date || data.date,
            time: time || data.time
          });

          console.log(`Task [${id}] updated successfully`);
          showMenu();
        });
        });
      });
    });
  });
  break;


    // exit
    case "5":
      console.log("Exiting hospital manager");
      rl.close();
      break;

    default:
      console.log("Invalid option");
      showMenu();
  }
}







