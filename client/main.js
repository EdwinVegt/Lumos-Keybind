(() => {
    const KEY = 'l';
    const MANAGE_POLICY = true;
    const SPELL = 'Lumos';
    const LOCK = 'Spell_Lumos';
    const isLumos = value => typeof value === 'string' && value.toLowerCase() === 'lumos';
    if (MANAGE_POLICY) Spells.setPolicy([LOCK]);

    const bound = Key.bind(KEY, 'up', () => {
        const index = Spells.currentLoadout();
        if (index === null) return;
        const state = Spells.loadout(index);
        if (!state || !Array.isArray(state.slots)) return;
        const existing = state.slots.findIndex(isLumos);
        if (existing >= 0) {
            Spells.cast(existing);
            return;
        }
        const empty = state.slots.findIndex(value => value == null);
        const slot = empty >= 0 ? empty : 3;
        const previous = state.slots[slot] ?? null;
        if (!Spells.setLoadoutSlot(slot, SPELL, index, false)) return;
        try {
            Spells.cast(slot);
        } finally {
            Spells.setLoadoutSlot(slot, previous, index, false);
        }
    });
    if (bound) Game.setKeySwallowed(KEY, true);
})();
