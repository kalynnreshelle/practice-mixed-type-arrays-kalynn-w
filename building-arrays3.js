// Task 1: Create the Profile
let profile = [
  "Aelin",         
  20,             
  "Premium",         
  "Terrasen",         
  ["reading", "sword fighting", "dancing"]  
];

// Task 2: Access and Log Profile Details
console.log("User's Name:", profile[0]); 
console.log("Second Hobby:", profile[4][1]);

// Task 3: Modify the Profile
profile[1] = 21; // Update age
profile[4].push("magic training"); 

// Task 4: Display the Updated Profile
console.log("Updated Profile:", profile);
