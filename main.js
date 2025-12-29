// Minute Garden Freezer
// Freezes the Garden at second 0 of every real time minute
// Unfreezes the Garden at second 59 of every real time minute

Game.registerMod("minute garden freezer", {
    is_garden_frozen: false,
    last_second_checked: null,
    interval_identifier: null,

    init: function () {
        var mod_self = this;

        this.interval_identifier = setInterval(function () {
            var farm_object = Game.Objects["Farm"];
            if (!farm_object || !farm_object.minigameLoaded) {
                return;
            }

            var garden_minigame = farm_object.minigame;
            if (!garden_minigame) {
                return;
            }

            var current_time = new Date();
            var current_second = current_time.getSeconds();

            if (current_second === mod_self.last_second_checked) {
                return;
            }
            mod_self.last_second_checked = current_second;

            if (current_second === 0) {
                if (garden_minigame.freeze === 0) {
                    FireEvent(l('gardenTool-2'), 'click'); // freeze
                }
                mod_self.is_garden_frozen = true;
            } else if (current_second === 59) {
                if (garden_minigame.freeze === 1) {
                    FireEvent(l('gardenTool-2'), 'click'); // unfreeze
                }
                mod_self.is_garden_frozen = false;
            }
        }, 200);

        Game.Notify(
            "Minute Garden Freezer loaded",
            "The Garden will freeze at second 0 and unfreeze at second 59 of each minute.",
            [16, 5]
        );
    },

    save: function () {
        return "";
    },

    load: function (str) {
    }
});
