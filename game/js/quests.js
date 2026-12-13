// quests.js — conversations.
//
// The original had a single Stage1..Stage5 ladder, shared by every NPC, and
// `person` was assigned but never read — so there was only ever one
// conversation in the game (and nothing in the overworld actually started it).
// Each speaker gets their own tree here, keyed by the same `stage` field.
//
// A node is { say, opts: [{ txt, go }] }, plus optionally:
//   quest  set Active_Quest
//   done   set Completed_Quest, and clear the active one
//   exit   close the conversation and go back to the map

RPG.module(function ($p, $G) { with ($p) { with ($G) {

$G.DIALOGUE = {

    // Fondasia — the original's dialogue, text kept as written.
    "Captain": {
        Stage1: { say: "Go Kill John", opts: [
            { txt: "Ok", go: "Stage2" },
            { txt: "No", go: "Stage3" }
        ]},
        Stage2: { say: "Here is the info", opts: [
            { txt: "Got it", go: "Stage4" },
            { txt: "I have changed my mind", go: "Stage3" }
        ]},
        Stage3: { say: "Are you sure...", opts: [
            { txt: "I have changed my mind", go: "Stage2" },
            { txt: "I am done here...", go: "Stage5" }
        ]},
        Stage4: { quest: "Kill John", exit: true },
        Stage5: { quest: "Delete Game Or Kill Yourself...", exit: true }
    },

    "Watchman": {
        Stage1: { say: "Wall's held three hundred years. The road has not.", opts: [
            { txt: "What road?", go: "Stage2" },
            { txt: "Carry on then", go: "Stage9" }
        ]},
        Stage2: { say: "South gate. Follow it down to Cape Point.\nThey still take coin there.", opts: [
            { txt: "What is at Cape Point?", go: "Stage3" },
            { txt: "Thanks", go: "Stage9" }
        ]},
        Stage3: { say: "Boats. And the only one that will sail\nwest to the island.", opts: [
            { txt: "I will go", go: "Stage4" },
            { txt: "Not today", go: "Stage9" }
        ]},
        Stage4: { quest: "Follow the road south to Cape Point", exit: true },
        Stage9: { exit: true }
    },

    // Cape Point
    "Harbourmaster": {
        Stage1: { say: "You are not crew and you are not cargo.\nSo what are you?", opts: [
            { txt: "A traveller", go: "Stage2" },
            { txt: "Trouble", go: "Stage3" }
        ]},
        Stage2: { say: "Then you will want the ferry at the end\nof the dock. It is yours, if you like.", opts: [
            { txt: "Why so generous?", go: "Stage3" },
            { txt: "I will take it", go: "Stage8" }
        ]},
        Stage3: { say: "Because Marlo's people work my dock after\ndark and I am short of men who will\nstand up to them.", opts: [
            { txt: "I will clear them out", go: "Stage4" },
            { txt: "Not my problem", go: "Stage9" }
        ]},
        Stage4: { quest: "Clear the smugglers off the dock", exit: true },
        Stage8: { quest: "Sail to the Island of Lost Hope", exit: true },
        Stage9: { exit: true }
    },

    "Fisherwoman": {
        Stage1: { say: "You are looking west. Everyone looks west\neventually.", opts: [
            { txt: "What is out there?", go: "Stage2" },
            { txt: "Just the weather", go: "Stage9" }
        ]},
        Stage2: { say: "Lost Hope. My father fished its shallows\nand came back grey.", opts: [
            { txt: "Grey?", go: "Stage3" },
            { txt: "I have heard enough", go: "Stage9" }
        ]},
        Stage3: { say: "He said the graves there are not finished\nbeing graves. Take a torch. Take two.", opts: [
            { txt: "I will remember that", go: "Stage9" }
        ]},
        Stage9: { exit: true }
    },

    // Fondasia, east of the river
    "Miller": {
        Stage1: { say: "Bridge still stands, then. Good.", opts: [
            { txt: "Why would it not?", go: "Stage2" },
            { txt: "Fine mill", go: "Stage9" }
        ]},
        Stage2: { say: "Men came through in the spring and took the toll\nthemselves. One is still camped up the north track.", opts: [
            { txt: "I will deal with him", go: "Stage3" },
            { txt: "Not my business", go: "Stage9" }
        ]},
        Stage3: { quest: "Run the bandit off the north track", exit: true },
        Stage9: { exit: true }
    },

    "Village Elder": {
        Stage1: { say: "Eastwood keeps to itself. We find that healthier.", opts: [
            { txt: "Healthier than what?", go: "Stage2" },
            { txt: "I will not trouble you", go: "Stage9" }
        ]},
        Stage2: { say: "Than the wood behind us. The wolves there were\nnever this bold, and the boar were never this big.", opts: [
            { txt: "Something is changing them", go: "Stage3" },
            { txt: "Wolves are wolves", go: "Stage9" }
        ]},
        Stage3: { say: "That is what the watchman says, and he watches west,\ntoward the sea. Toward that island.", opts: [
            { txt: "I will thin the wood", go: "Stage4" },
            { txt: "I have heard enough", go: "Stage9" }
        ]},
        Stage4: { quest: "Clear the wolves and boar from Eastwood", exit: true },
        Stage9: { exit: true }
    },

    // the western headland at Cape Point
    "Lighthouse Keeper": {
        Stage1: { say: "I keep it lit. That is the whole of the job,\nand lately it is work enough.", opts: [
            { txt: "Why lately?", go: "Stage2" },
            { txt: "Good light", go: "Stage9" }
        ]},
        Stage2: { say: "Because something out west puts it out.\nNot wind. It goes dark all at once.", opts: [
            { txt: "What is out west?", go: "Stage3" },
            { txt: "Keep at it", go: "Stage9" }
        ]},
        Stage3: { say: "Open water, and then Lost Hope. If you sail,\nsail by day and do not stop rowing.", opts: [
            { txt: "I intend to go", go: "Stage4" },
            { txt: "I will stay ashore", go: "Stage9" }
        ]},
        Stage4: { quest: "Sail to the Island of Lost Hope", exit: true },
        Stage9: { exit: true }
    },

    // The island
    "Hermit": {
        Stage1: { say: "You rowed here. On purpose.", opts: [
            { txt: "Who are you?", go: "Stage2" },
            { txt: "What is the obelisk?", go: "Stage3" }
        ]},
        Stage2: { say: "The last of the watch. The others are in\nthe ground, and the ground is restless.", opts: [
            { txt: "What is the obelisk?", go: "Stage3" },
            { txt: "I will look around", go: "Stage9" }
        ]},
        Stage3: { say: "Saather's marker. His Herald stands at it\nand will not move while it stands.", opts: [
            { txt: "Then I will move him", go: "Stage4" },
            { txt: "I have seen enough", go: "Stage9" }
        ]},
        Stage4: { quest: "Face the Herald of Saather", exit: true },
        Stage9: { exit: true }
    }
};

$G.test = function () {

    var tree = DIALOGUE[person] || DIALOGUE.Captain;
    var node = tree[stage] || tree.Stage1;

    if (node.quest) { Active_Quest = node.quest; }
    if (node.done)  { Completed_Quest = node.done; }

    if (node.exit) {
        stage = "Stage1";
        go_to(return_page);
        return;
    }

    background(236, 232, 222);
    fill(60, 52, 44);
    rect(26, 30, 348, 24);
    fill(236, 232, 222);
    textSize(14);
    textAlign(CENTER, CENTER);
    text(person, 200, 42);

    fill(248, 246, 240);
    rect(26, 62, 348, 100);
    fill(28, 24, 20);
    textSize(14);
    text(node.say, 200, 112);

    var opts = node.opts || [];
    var top = 190, gap = 56;
    for (var k = 0; k < opts.length; k++) {
        Button("Talking", 60, top + k * gap, 280, 44, opts[k].go, opts[k].txt, 14);
    }
};

}}});
