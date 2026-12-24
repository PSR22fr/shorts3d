import sys, os, json
sys.path.insert(0, 'batch100')
import day3, day4, day5
E = "bananas spaghetti salty icefloat lemonface gumswallow eggcook scabitch stubtoe earwax eyebooger sunburn stalechips breadsmell".split() + list(day3.S) + list(day4.S) + list(day5.S)
E = [e for e in E if not os.path.exists(f'src/words-{e}.json')]
print(len(E), file=sys.stderr)
print(json.dumps([" ".join(E[i::15]) for i in range(15)]))
