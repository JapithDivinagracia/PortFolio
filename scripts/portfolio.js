
/* =========================
   PROJECT REPOSITORY DATA
========================= */

// IT24A and IT20A are loaded directly from their public GitHub repositories.
// IT21A keeps the source code you already added.

const projects = {
    IT24A: null,

    IT21A: {
        PRELIM: {
            "lab2exercise.java": `package PRELIM;
import java.util.Scanner;

public class lab2exercise {
    public static void main(String[] args) {

        Scanner jap = new Scanner(System.in);

        System.out.print("Input the 1st number: ");
        int num1 = jap.nextInt();

        System.out.print("Input the 2nd number: ");
        int num2 = jap.nextInt();

        System.out.print("Input the 3rd number: ");
        int num3 = jap.nextInt();

        jap.close();

        if (num1 >= num2 && num1 >= num3) {
            System.out.println("The greatest number is: " + num1);
        } else if (num2 >= num1 && num2 >= num3) {
            System.out.println("The greatest number is: " + num2);
        } else {
            System.out.println("The greatest number is: " + num3);
        }
    }
}`
        },

        FINAL: {
            "AbstractionDemo.java": `abstract class BankAccount {

    // Abstract method
    abstract void withdraw(double amount);

    // Regular method
    void displayMessage() {
        System.out.println("Welcome to the Bank Account System.");
    }
}

class SavingsAccount extends BankAccount {

    @Override
    void withdraw(double amount) {
        System.out.println("Withdrawn from Savings Account: " + amount);
    }
}

class CheckingAccount extends BankAccount {

    @Override
    void withdraw(double amount) {
        System.out.println("Withdrawn from Checking Account: " + amount);
    }
}

public class AbstractionDemo {

    public static void main(String[] args) {

        System.out.println("=== ABSTRACTION DEMO ===");

        BankAccount account1 = new SavingsAccount();
        BankAccount account2 = new CheckingAccount();

        account1.displayMessage();
        account1.withdraw(500);

        System.out.println();

        account2.displayMessage();
        account2.withdraw(1000);
    }
}`
        }
    },

    IT20A: null
};


/* =========================
   GITHUB REPOSITORY SETTINGS
========================= */

// GitHub repository details for each project.
const githubRepositories = {
    IT24A: {
        owner: "JapithDivinagracia",
        repository: "it24a",
        branch: "main"
    },

    IT20A: {
        owner: "JapithDivinagracia",
        repository: "divinagraciaIT20A",
        branch: "main"
    }
};


/* =========================
   GET HTML ELEMENTS
========================= */

const projectCards = document.querySelectorAll(".folder-card");

const folderDisplay = document.getElementById("folder-display");
const folderName = document.getElementById("folder-name");
const fileExplorer = document.getElementById("file-explorer");

const closeFolderButton = document.getElementById("close-folder");

const codeViewer = document.getElementById("code-viewer");
const selectedFile = document.getElementById("selected-file");
const codeDisplay = document.getElementById("code-display");

const copyButton = document.getElementById("copy-code");
const downloadButton = document.getElementById("download-code");
const codeStatus = document.getElementById("code-status");

// Store the currently selected file.
let currentFileName = "";
let currentCode = "";


/* =========================
   LOAD GITHUB PROJECTS
========================= */

async function loadGitHubProject(projectName) {

    // Do not download the same repository more than once.
    if (projects[projectName] !== null) {
        return projects[projectName];
    }

    // Get the correct GitHub repository settings.
    const repositoryInfo = githubRepositories[projectName];

    const treeURL =
        `https://api.github.com/repos/${repositoryInfo.owner}/${repositoryInfo.repository}/git/trees/${repositoryInfo.branch}?recursive=1`;

    const response = await fetch(treeURL);

    if (!response.ok) {
        throw new Error(`Unable to load the ${projectName} GitHub repository.`);
    }

    const data = await response.json();

    // Create the root folder structure.
    const root = {};

    // Turn every GitHub file path into folders and files.
    data.tree.forEach(item => {

        // Skip folders; the file paths will create them automatically.
        if (item.type !== "blob") return;

        const parts = item.path.split("/");
        const fileName = parts.pop();

        let currentFolder = root;

        // Create nested folders when needed.
        parts.forEach(folder => {

            if (!currentFolder[folder]) {
                currentFolder[folder] = {};
            }

            currentFolder = currentFolder[folder];
        });

        // Save the original GitHub path for this file.
        currentFolder[fileName] = {
            __githubPath: item.path
        };
    });

    // Keep the loaded repository in memory.
    projects[projectName] = root;

    return root;
}


/* =========================
   OPEN PROJECT FOLDER
========================= */

projectCards.forEach(card => {

    card.addEventListener("click", async () => {

        const projectName = card.dataset.project;

        // Display the selected project.
        folderName.textContent = projectName;

        folderDisplay.hidden = false;

        // Clear the previous code viewer.
        clearCodeViewer();

        // Update the selected project card.
        projectCards.forEach(item => {

            const selected = item === card;

            item.classList.toggle("active", selected);

            item.querySelector(".folder-toggle").textContent =
                selected ? "−" : "+";
        });

        // Show a loading message.
        fileExplorer.innerHTML = "";

        const loadingMessage = document.createElement("p");
        loadingMessage.textContent = "Loading repository contents...";
        fileExplorer.appendChild(loadingMessage);

        folderDisplay.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        try {

            let contents = projects[projectName];

            // Load IT24A or IT20A directly from GitHub.
            if (projectName === "IT24A" || projectName === "IT20A") {
                contents = await loadGitHubProject(projectName);
            }

            displayFolderContents(projectName);

        } catch (error) {

            fileExplorer.innerHTML = "";

            const errorMessage = document.createElement("p");
            errorMessage.textContent =
                "Unable to load the repository. Please try again.";

            errorMessage.style.color = "#ff8080";

            fileExplorer.appendChild(errorMessage);

            console.error(error);
        }
    });
});


/* =========================
   DISPLAY FOLDER CONTENTS
========================= */

function displayFolderContents(projectName) {

    fileExplorer.innerHTML = "";

    const contents = projects[projectName];

    if (!contents || Object.keys(contents).length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "No repository files have been added yet.";

        message.style.color = "#b9a8b0";

        fileExplorer.appendChild(message);

        return;
    }

    renderItems(contents, fileExplorer, projectName);
}


/* =========================
   CREATE FOLDERS AND FILES
========================= */

function renderItems(items, container, projectName) {

    Object.entries(items).forEach(([name, content]) => {

        // A GitHub file has a __githubPath property.
        const isGitHubFile =
            content &&
            typeof content === "object" &&
            typeof content.__githubPath === "string";

        // Ordinary objects represent folders.
        const isFolder =
            typeof content === "object" &&
            content !== null &&
            !isGitHubFile;

        // Create a folder or file button.
        const button = document.createElement("button");

        button.type = "button";

        button.className = isFolder
            ? "explorer-item folder"
            : "explorer-item file";

        // Add the folder or file icon.
        const icon = document.createElement("span");

        icon.textContent = isFolder ? "📁" : "📄";

        const label = document.createElement("span");

        label.textContent = name;

        button.appendChild(icon);
        button.appendChild(label);

        container.appendChild(button);

        if (isFolder) {

            // Create a container for nested folders.
            const children = document.createElement("div");

            children.className = "folder-children";
            children.hidden = true;

            container.appendChild(children);

            button.addEventListener("click", () => {

                children.hidden = !children.hidden;

                icon.textContent = children.hidden ? "📁" : "📂";
            });

            // Display nested folder contents.
            renderItems(content, children, projectName);

        } else {

            // Open an actual GitHub file.
            button.addEventListener("click", async () => {

                if (isGitHubFile) {

                    await openGitHubFile(
                        projectName,
                        name,
                        content.__githubPath
                    );

                } else {

                    // Open an existing locally stored file.
                    openFile(name, content);
                }
            });
        }
    });
}


/* =========================
   OPEN GITHUB SOURCE FILE
========================= */

async function openGitHubFile(projectName, fileName, filePath) {

    // Get the repository details for the selected project.
    const repositoryInfo = githubRepositories[projectName];

    currentFileName = fileName;

    selectedFile.textContent = fileName;
    codeDisplay.textContent = "Loading source code...";

    codeViewer.hidden = false;

    codeStatus.textContent = "";

    codeViewer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    try {

        // Download the original file from GitHub.
        const fileURL =
            `https://raw.githubusercontent.com/${repositoryInfo.owner}/${repositoryInfo.repository}/${repositoryInfo.branch}/${filePath}`;

        const response = await fetch(fileURL);

        if (!response.ok) {
            throw new Error("Unable to load this source file.");
        }

        const code = await response.text();

        currentCode = code;

        // Display the original source code.
        codeDisplay.textContent = code;

    } catch (error) {

        currentCode = "";

        codeDisplay.textContent =
            "Unable to display this file. Please try again.";

        codeStatus.textContent = "Could not load the source code.";

        console.error(error);
    }
}


/* =========================
   OPEN LOCAL SOURCE CODE
========================= */

function openFile(fileName, code) {

    currentFileName = fileName;
    currentCode = code;

    selectedFile.textContent = fileName;
    codeDisplay.textContent = code;

    codeViewer.hidden = false;

    codeStatus.textContent = "";

    codeViewer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =========================
   COPY SOURCE CODE
========================= */

copyButton.addEventListener("click", async () => {

    if (!currentCode) return;

    try {

        await navigator.clipboard.writeText(currentCode);

        codeStatus.textContent = "Code copied successfully!";

    } catch (error) {

        codeStatus.textContent =
            "Unable to copy. Please copy the code manually.";
    }
});


/* =========================
   DOWNLOAD SOURCE CODE
========================= */

downloadButton.addEventListener("click", () => {

    if (!currentCode) return;

    // Create a downloadable source file.
    const blob = new Blob(
        [currentCode],
        { type: "text/plain" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = currentFileName;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    codeStatus.textContent = "Download started!";
});


/* =========================
   CLEAR CODE VIEWER
========================= */

function clearCodeViewer() {

    currentFileName = "";
    currentCode = "";

    selectedFile.textContent = "No file selected";
    codeDisplay.textContent = "";

    codeViewer.hidden = true;

    codeStatus.textContent = "";
}


/* =========================
   CLOSE PROJECT FOLDER
========================= */

closeFolderButton.addEventListener("click", () => {

    // Hide the opened folder.
    folderDisplay.hidden = true;

    // Reset all project cards.
    projectCards.forEach(card => {

        card.classList.remove("active");

        card.querySelector(".folder-toggle").textContent = "+";
    });

    // Clear the source code viewer.
    clearCodeViewer();
});
