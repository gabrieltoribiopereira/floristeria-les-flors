# Vault de coordinació — Floristeria Les Flors

Aquesta carpeta és un **vault d'Obsidian** on es registra l'estat del treball del projecte
en format markdown. Serveix perquè diversos agents de Claude Code puguin repartir-se les
tasques i saber en tot moment què està fet, què està en curs i què queda pendent.

> Tot el contingut d'aquesta carpeta s'escriu **en català** i en **markdown compatible amb
> Obsidian** (enllaços `[[...]]`, sense HTML).

## Mapa del vault

- [[INDEX]] — tauler principal: descripció del projecte + taula de tasques + enllaços a cada nota.
- `tasques/` — una nota `.md` per tasca, amb objectiu, fitxers que toca, decisions i log.
- [[DECISIONS]] — registre de decisions tècniques importants (stack, paleta, simplificacions).

## Regles de treball (obligatòries per a tots els agents)

1. **Llegeix `INDEX.md` abans de començar** qualsevol tasca, per veure què està `🔄 en curs`
   o `✅ fet` i no duplicar feina.
2. **En començar una tasca**, marca el seu `Estat` com `🔄 en curs` a la taula de `INDEX.md`,
   posa-hi el teu identificador d'agent i l'hora.
3. **En acabar**, marca-la `✅ fet`, afegeix una entrada al `## Log` de la seva nota i
   actualitza la columna `Fitxers afectats`.
4. **Una sola tasca = un sol agent alhora.** Si dos agents treballen en paral·lel, han de
   tocar tasques i fitxers **diferents** per no trepitjar-se.
5. **Commit per tasca**: després de completar una tasca, fes un commit de git amb el nom de
   la tasca com a missatge (p. ex. `animacio-petals`).

## Estats

| Símbol | Significat |
| ------ | ---------- |
| 🔲 | pendent |
| 🔄 | en curs |
| ✅ | fet |

## Identificadors d'agent

Usa un identificador curt i estable, p. ex. `agent-A`, `agent-B`. Anota'l a la columna
`Agent` de la taula de `INDEX.md` mentre tinguis una tasca `🔄 en curs`.
