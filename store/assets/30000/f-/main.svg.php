<svg>
    <rect x='250' y='300' width='300' height='700' fill="#808080"/>
    <g data-if="3 lights">
        <circle cx='400' cy='430' r='75' fill='<?= hasOption(1) ? "#f96982" : "#4c1f26" ?>'/>
        <circle cx='400' cy='640' r='75' fill='<?= hasOption(2) ? "#f69b14" : "#4b3005" ?>'/>
        <circle cx='400' cy='860' r='75' fill='<?= hasOption(3) ? "#96f06e" : "#2f4b22" ?>'/>
    </g>
</svg>