#!/usr/bin/env node
const { Command } = require("commander");
const axios = require("axios");
const program = new Command();
program
  .command("greet <name>")
  .description("Greet a person")
  .action((name) => {
    console.log(`Hello ${name}`);
  });

program
  .command("add <num1> <num2>")
  .description("Add two numbers")
  .action((num1, num2) => {
    console.log(Number(num1) + Number(num2));
  });

program
  .command("joke")
  .description("Random Joke")
  .action(async () => {
    try {
      const response = await axios.get(
        "https://official-joke-api.appspot.com/random_joke",
      );
      console.log(response.data.setup);
      console.log(response.data.punchline);
    } catch (error) {
      console.log(error);
    }
  });

program.parse();
