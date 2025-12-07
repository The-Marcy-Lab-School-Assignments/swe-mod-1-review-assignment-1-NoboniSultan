const uniqueNames = (names) => {
    const lowerList = [];
    const result = [];
    for (const name of names) {
        const lower = name.toLowerCase();

        if (!lowerList.includes(lower)) {
            lowerList.push(lower);
            result.push(name);
        }
    }
    return result;
}

console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));
// ["Maya", "Carlos", "sarah"]

console.log(uniqueNames(["ALEX", "Alex", "alex", "AlEx"]));
// ["ALEX"]
