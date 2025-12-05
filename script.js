const items = [
    { id: 1, name: "Alice Smith", image: "https://i.pravatar.cc/400?img=1" },
    { id: 2, name: "Bob Johnson", image: "https://i.pravatar.cc/400?img=11" },
    { id: 3, name: "Carol Williams", image: "https://i.pravatar.cc/400?img=5" },
    { id: 4, name: "David Brown", image: "https://i.pravatar.cc/400?img=8" },
    { id: 5, name: "Eva Davis", image: "https://i.pravatar.cc/400?img=9" },
    { id: 6, name: "Frank Miller", image: "https://i.pravatar.cc/400?img=12" },
    { id: 7, name: "Grace Wilson", image: "https://i.pravatar.cc/400?img=16" },
    { id: 8, name: "Henry Moore", image: "https://i.pravatar.cc/400?img=13" },
    { id: 9, name: "Ivy Taylor", image: "https://i.pravatar.cc/400?img=20" },
    { id: 10, name: "Richard Sinn", image: "./profRS.jpeg" }
];

let currentIndex = 0;
let votes = {
    hot: [],
    not: []
};

function init() {
    const savedVotes = localStorage.getItem("hotOrNotVotes");
    const savedIndex = localStorage.getItem("hotOrNotIndex");

    if (savedVotes) {
        votes = JSON.parse(savedVotes);
    }
    if (savedIndex) {
        currentIndex = parseInt(savedIndex);
    }
}
init();

$(document).on("pagecreate", "#voting-page", function() {
    renderItem();

    $("#btn-hot").off("click").on("click", function() {
        castVote("hot");
    });

    $("#btn-not").off("click").on("click", function() {
        // Check if it's the 10th item (index 9)
        if (currentIndex === items.length - 1) {
            alert("You are stupid");
            // Hide the Not button container so only Yes is available
            $(this).closest("div").hide();
            return;
        }
        castVote("not");
    });
});

// Initialize Results Page
$(document).on("pagebeforeshow", "#results-page", function() {
    renderResults();
});

$(document).on("click", "#btn-restart", function() {
    resetApp();
});

function renderItem() {
    if (currentIndex >= items.length) {
        $("body").pagecontainer("change", "#results-page");
        return;
    }

    // Ensure "Not" button is visible (it might have been hidden on the last item)
    $("#btn-not").closest("div").show();

    const item = items[currentIndex];
    $("#item-name").text(item.name);
    $("#item-image").attr("src", item.image);
    $("#progress-text").text(`Item ${currentIndex + 1} of ${items.length}`);
}

function castVote(type) {
    if (currentIndex >= items.length) return;

    const item = items[currentIndex];
    
    if (type === "hot") {
        votes.hot.push(item);
    } else {
        votes.not.push(item);
    }

    currentIndex++;
    saveState();
    renderItem();
}

function saveState() {
    localStorage.setItem("hotOrNotVotes", JSON.stringify(votes));
    localStorage.setItem("hotOrNotIndex", currentIndex);
}

function renderResults() {
    const hotList = $("#list-hot");
    const notList = $("#list-not");

    hotList.empty();
    notList.empty();

    if (votes.hot.length === 0) {
        hotList.append("<li>No items voted Hot</li>");
    } else {
        votes.hot.forEach(item => {
            hotList.append(`<li><img src="${item.image}">${item.name}</li>`);
        });
    }

    if (votes.not.length === 0) {
        notList.append("<li>No items voted Not</li>");
    } else {
        votes.not.forEach(item => {
            notList.append(`<li><img src="${item.image}">${item.name}</li>`);
        });
    }

    // Refresh lists
    try {
        hotList.listview("refresh");
        notList.listview("refresh");
    } catch (e) {
        hotList.closest("ul").trigger("create");
    }
}

function resetApp() {
    currentIndex = 0;
    votes = { hot: [], not: [] };
    saveState();
    $("body").pagecontainer("change", "#voting-page");
    // Ensure UI is reset
    $("#btn-not").closest("div").show();
}

$(document).on("pagebeforeshow", "#voting-page", function() {
    if (currentIndex < items.length) {
        renderItem();
    }
});
