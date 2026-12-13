class ProjectUpdates extends HTMLElement {
    static observedAttributes = ["show-more"];

    connectedCallback() {
        this.button = this.querySelector("button");
        this.message = this.querySelector('[role="status"]');
        this.list = this.querySelector("ul");

        this.button.addEventListener("click", () => this.loadUpdates());
        this.hidden = false;
    }

    attributeChangedCallback() {
        const rows = this.querySelectorAll("li");

        rows.forEach((row, index) => {
            row.hidden = index > 0 && !this.hasAttribute("show-more");
        });
    }

    async loadUpdates() {
        const repo = "Brendis7377/cse134b-HW6";

        this.button.disabled = true;
        this.message.textContent = "Loading updates…";
        this.list.replaceChildren();

        try {
            const response = await fetch(
                `https://api.github.com/repos/${repo}/commits?per_page=5`
            );

            if (!response.ok) {
                throw new Error("Couldn’t load updates");
            }

            const commits = await response.json();

            for (const commit of commits) {
                if (!/^[a-f0-9]{40}$/.test(commit.sha)) continue;

                const row = document.createElement("li");
                const link = document.createElement("a");

                link.href = `https://github.com/${repo}/commit/${commit.sha}`;
                link.textContent = commit.commit.message.split("\n")[0];

                row.append(link);
                this.list.append(row);
            }

            this.attributeChangedCallback();
            this.message.textContent = "Updates loaded!";
            this.button.textContent = "Refresh updates";
        } catch {
            this.list.replaceChildren();
            this.message.textContent = "I couldn’t load the updates. Try again or use the GitHub link above.";
            this.button.textContent = "Try again";
        } finally {
            this.button.disabled = false;
            this.button.focus();
        }
    }
}

customElements.define("project-updates", ProjectUpdates);

const updates = document.querySelector("project-updates");
const checkbox = document.querySelector("#show-more-updates");

checkbox.checked = localStorage.getItem("showMoreUpdates") === "true";
updates.toggleAttribute("show-more", checkbox.checked);
document.querySelector("#updates-preference").hidden = false;

checkbox.addEventListener("change", () => {
    updates.toggleAttribute("show-more", checkbox.checked);
    localStorage.setItem("showMoreUpdates", String(checkbox.checked));
});