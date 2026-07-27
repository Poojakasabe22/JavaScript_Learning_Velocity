// 16. Cricket Score
// 100+ -> Century
// 50+  -> Half Century
// 0    -> Duck
// Else -> Normal Score


let score = 75;

if (score >= 100) {

    console.log("Century");

} else if (score >= 50) {

    console.log("Half Century");

} else if (score == 0) {

    console.log("Duck");

} else {

    console.log("Normal Score");

}