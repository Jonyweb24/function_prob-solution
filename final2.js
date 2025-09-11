// problem-1
function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";
    } else {
     fare = fare + (fare * 0.2) + 30;
     return  fare;
  }
}
// console.log(totalFine(60))
// Problem-02 : Clean & Capitalize Characters
function  onlyCharacter(str) {
    if (typeof str !== "string") {
    
        return "Invalid";
  } else{
    
    return str.split (" ").join("").toUpperCase()
  }
}
//    console.log(onlyCharacter( ["hack", "me"]))

// Problem-03 : FIFA Best Team Award 
     function  bestTeam(team1, team2) {
        if (typeof team1 !== "object" || team1 === null ||
        typeof team2 !== "object" || team2 === null) {
        return "Invalid";
    }

         let teamCard1 = team1.foul + team1.cardY + team1.cardR ;
         let teamCard2 = team2.foul + team2.cardY + team2.cardR ;

         if (teamCard1 < teamCard2) {
              return team1.name;
         } else if  (teamCard2 < teamCard1) {
            return team2.name;
          } else {
            return "Tie"
         }
    }

//    const Japan= { name: "Japan", foul: 10, cardY: 0, cardR: 0 }
//    const Korea = { name: "Korea", foul: 5, cardY: 2, cardR: 3 }
//     console.log(bestTeam( Japan, Korea))

// Problem-04: Same Same But Different  
function isSame(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "invalid";
  }
  
  if (arr1.length !== arr2.length) {
    return false;
  }
  
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

// Problem-05: Exam Result Report Generator
function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }
    if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 };
    }

    let total = 0;
    let pass = 0;
    let fail = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
        if (marks[i] >= 40) {
            pass++;
        } else {
            fail++;
        }
    }

    let avg = Math.round(total / marks.length);

    return { finalScore: avg, pass: pass, fail: fail };
}
