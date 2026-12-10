const program =
  "ogogbrrrbgovgrorgbvvgrrgvbbgggrrgvorrvorvvgoggrbbovgrgvobgboooovbvrgoogvbbvgrrrrbovoorgbovrbvvrbvrorbboovbgrggogrbovbgvrrrrobvovvrvgrvvgbgbggggvbgvbrggoorbvrbvrvgrvoggvbggorbbgroborvrovrvvorvrgogvorgobgggoogggvggrorvbgrvrorgggbvvgbrvbbgoorbvrovvorrorboboooggooovvorborggbboobrroobvbbvvorgggrogrorgovbvbvvroborbrboororbvrgoborvgovorrgvvvgororrbrovbbrvvrbrgoggvvrvvbrbrggrrgvvobggrggvgrororoggbvrbororvgvvovvvvvrrrgvovbvrgbgrggvovogbvgvgrbrorbgogrorrgvbggbgrvgbrgggobggrggrrrgvbobvvrgobgvgobbgrgrrbvbovrorbbvbobvvoboogovvgrobbborovogbggobvrvvgrvogooorrbvrgrorrbvgbgvvbrbrrrrvgvbbovvrbborrrbgrgovrggrvovrvrggvoovboovbvvrbvgrgggovvogrborrvogogbooggvrbbrrovgvgrgogrgbbrvrrrovgvobbvrorrgrvrrovvrvvogbgbgvbroovogobgvrgoggggrbrgrbovobvvgvgborvovbvbbbvoroboobgogorrrbvrvgrvgrvvgvogvogvrgvvgrrorvogvgvgrggrrggvrvvvrvggrrborgrogoroorgrborbooggbrvoorobbvboogrvrvbvobogobbvvgorrvgvvogboroovrbogrvovroggbrbbooroovggvvgroorvgrgboogogorobrggvbgvbvoorbbrvrbvrvgvgrbgvbbovbgvggbrogvgbgbrbovorgvggggrgvvvvrrvroovgvvoogorrgoovoroorrrboogvrobvggorvogrggogoovorvvbbvgrvgrbbrovoororrvvbobvgbvgoogogorbbobgvbbb";
const nodes = "roygbv";

let prgCount = 0;

let programMap = {
  r: 0,
  o: 0,
  y: 0,
  g: 0,
  b: 0,
  v: 0,
};

while (prgCount < program.length) {
  programMap[program[prgCount]]++;
  prgCount++;
}

prgCount = 0;

const result = () => {
  let distance = 0;

  while (prgCount < program.length) {
    let currentIndex = distance % nodes.length;

    let targetSteps = nodes.length;

    let targetIndex = (currentIndex + targetSteps) % nodes.length;

    while (targetSteps > 0) {
      let waypoint = nodes[targetIndex];

      if (programMap[waypoint] > 0) {
        programMap[waypoint]--;

        distance += targetSteps;

        prgCount++;

        break;
      } else {
        targetSteps--;

        targetIndex = (currentIndex + targetSteps) % nodes.length;
      }
    }
  }

  return distance;
};

result();
