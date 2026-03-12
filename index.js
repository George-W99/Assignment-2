const path = require("path");
const event = require("events");
const fs = require("fs");
const os = require("os");

const emitter = new event();

// Assignment 2
// 1
const fileAndDirPath = () =>
  console.log(`File : ${__filename} ,Dir : ${__dirname}`);
fileAndDirPath();
// ===================================================
// 2
const fileName = (filePath) => path.basename(filePath);
console.log(fileName("/user/files/report.pdf"));
// ===================================================
// 3
const buildPathFromObject = (obj) => path.format(obj);
const testObj = { dir: "\\folder", name: "app", ext: ".js" };
console.log(buildPathFromObject(testObj));
// ===================================================
// 4
const fileExt = (file) => path.extname(file);
console.log(fileExt("\\docs\\readme.md"));
// ===================================================
// 5
const pathParse = (filePath) => path.parse(filePath);
console.log(pathParse("/home/app/main.js"));
// ===================================================
// 6
const isAbsloute = (filePath) => path.isAbsolute(filePath);
console.log(isAbsloute("/home/user/file.txt"));
// ===================================================
// 7
const joinPath = (...paths) => path.join(...paths);
console.log(joinPath("src", "components", "App.js"));
// ===================================================
// 8
const pathResolve = (file) => path.resolve(file, "C:");
console.log(pathResolve("./index.js"));
// ===================================================
// 9
const pathJoin = (path1, path2) => path.join(path1, path2);
console.log(pathJoin("/folder1", "/folder2/file.txt"));
// ===================================================
// 10
const deleteFileAsync = (file) => {
  const fileP = path.resolve(file);
  if (fs.existsSync(fileP)) {
    fs.unlinkSync(fileP);
    console.log(`the ${file} is deleted`);
  } else {
    console.log(`the ${file} doesn't exist`);
  }
};
deleteFileAsync("./file.txt");
// ===================================================
// 11
const createFolderAsync = (folderPath) => {
  fs.mkdirSync(folderPath, { recursive: true });
  console.log("Success");
};
createFolderAsync("./Test");
// ===================================================
// 12
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");
// ===================================================
// 13
emitter.on("login", (username) => {
  console.log(`User logged in : ${username}`);
});
emitter.emit("login", "Ahmed");
// ===================================================
// 14
const fileReaderAsync = (filePath) => fs.readFileSync(filePath, "utf-8");
console.log(`the file content => "${fileReaderAsync("./notes.txt")}"`);
// ===================================================
// 15
const fileWriteAsync = (filePath, content) =>
  fs.writeFileSync(filePath, content);
fileWriteAsync("./async.txt", "Test123");
// ===================================================
// 16
const fileExist = (filePath) => fs.existsSync(filePath);
console.log(fileExist("./notes.txt"));
// ===================================================
// 17
const osPlatform = () => {
  return { platform: os.platform(), Arch: os.arch() };
};
console.log(osPlatform());