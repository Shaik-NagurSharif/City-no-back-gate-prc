// env variables
// commanda line arguments
// exit code
// Process lifecycle events

// Read backend port from env files
// Read secrets - db urls, api keys, password, google Auth , MFA etc..
// Raed CLI arguments in scripts

import process from "node:process";
// process.env

// // dot env
// const Env = process.env;

// const nodeEnv = Env.NODE_ENV ?? "development";

// // Process.env values are always string or undefined

// const port = Number(Env.PORT ?? 3000);

// Needed clarification
// process.argv -> [
//     "/path to the node",
//     "/path to the file -> Relative path -> src\01-process-object.ts",
//     "Custom argument going to give -> start"
// ]

const command = process.argv[2] ?? "start";
// { command: 'start' }
// Process finished with exit code 0 -> success 1-> fail

// Fail flag
const shouldFail = process.argv.includes("--fail");
// Crash Falg
const shouldCrash = process.argv.includes("--crash");

// No need to add async here
// node is already shutting down
// final log , final cleanup

process.on("exit", (code) => {
  console.log(`Process finished with exit code ${code}`);
});

function runApp():void{
    console.log({
        command,
    });

    if (shouldFail){
        console.error("Manual Failure triggered with --fail flag");
        process.exit(1);
    }

    if (shouldCrash){
        console.error("Manual Failure triggered with --Crash flag");
        process.exit(1);
    }

    // npm run test:process -- start --crash

    // > city-no-back-gate-prc@1.0.0 test:process
    // > tsx src/01-process-object.ts start --crash

    // { command: 'start' }
    // Manual Failure triggered with --Crash flag
    // Process finished with exit code 1
    
}

runApp();
