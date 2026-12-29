export default class TRICUBE_CHALLENGE_SHEET extends ActorSheet{
    static get defaultOptions() {
      return foundry.utils.mergeObject(super.defaultOptions, {
          classes: ["tricube", "sheet", "actor"],
          template: "systems/tricube/templates/actors/challenge.html",
          width: 600,
          height: 530,
          tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "general" }]
        });
  
    }
    getData() {
      const data = super.getData();
      data.isGM = game.user.isGM;
      return data;
    }

    activateListeners(html)
	  {
		  super.activateListeners(html);
      html.find('a.rank-change').click(this._onRankIncrease.bind(this));
      html.find('a.rank-change').contextmenu(this._onRankDecrease.bind(this));
      html.find('a.trait-change').click(this._onTraitChange.bind(this));
      html.find('a.difficulty-change').click(this._onDifficultyChange.bind(this));
      html.find('a.effort-change').contextmenu(this._onEffortIncrease.bind(this));
      html.find('a.effort-change').click(this._onEffortDecrease.bind(this));
    }
  
    async _onRankIncrease(event, data)
    {
      event.preventDefault();
      const dataset = event.currentTarget.dataset;
      let rank=this.actor.system.rank
      rank++
      if (rank > 6){rank=6}
      await this.actor.update ({ 'system.rank': rank });
      return;
    }

    async _onRankDecrease(event, data)
    {
      event.preventDefault();
      const dataset = event.currentTarget.dataset;
      let rank=this.actor.system.rank
      rank--
      if (rank < 1){rank=1}
      await this.actor.update ({ 'system.rank': rank });
      return;
    }

    async _onTraitChange(event, data)
    {
      event.preventDefault();
      if (!game.user.isGM) return;
      const traits = ["", "Agile", "Brawny", "Crafty"];
      const current = traits.indexOf(this.actor.system.trait ?? "");
      await this.actor.update ({ 'system.trait': traits[(current + 1) % traits.length] });
      return;
    }

    async _onDifficultyChange(event, data)
    {
      event.preventDefault();
      if (!game.user.isGM) return;
      const difficulties = [4, 5, 6];
      const current = difficulties.indexOf(this.actor.system.difficulty);
      await this.actor.update ({ 'system.difficulty': difficulties[(current + 1) % difficulties.length] });
      return;
    }

    async _onEffortIncrease(event, data)
    {
      event.preventDefault();
      const dataset = event.currentTarget.dataset;
      let effort=this.actor.system.resources.effort.value
      let max_effort=this.actor.system.resources.effort.max
      console.log ("EFFORT: "+effort+" MAX: "+max_effort)
      if (event.shiftKey) {
        max_effort++
        if (max_effort > 36){max_effort=36}
        await this.actor.update ({ 'system.resources.effort.max': max_effort });
      }
      else
      {
        effort++
        if (effort > max_effort){effort=max_effort}
        await this.actor.update ({ 'system.resources.effort.value': effort });
      } 
      return;
    }

    async _onEffortDecrease(event, data)
    {
      event.preventDefault();
      const dataset = event.currentTarget.dataset;
      let effort=this.actor.system.resources.effort.value
      let max_effort=this.actor.system.resources.effort.max
      console.log ("EFFORT: "+effort+" MAX: "+max_effort)
      if (event.shiftKey) {
        max_effort--
        if (max_effort < 1){max_effort=1}
        await this.actor.update ({ 'system.resources.effort.max': max_effort });
        if (effort > max_effort){
          effort=max_effort
          await this.actor.update ({ 'system.resources.effort.value': effort });
        }
      }
      else{
        effort--
        if (effort < 0){effort=0}
        await this.actor.update ({ 'system.resources.effort.value': effort });
      }
      
      return;
    }
  
  }