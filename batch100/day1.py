import os
S={}
S["cilantro"]="""Your friend puts cilantro on everything. You take one bite, and it tastes like hand soap.
You're not being picky. Your nose is just built different.
Cilantro leaves are full of little smell molecules called aldehydes.
You know what else has those? Soap. And stink bugs.
When you chew, the smell floats up the back of your throat, right into your nose.
Up there, you have hundreds of tiny smell sensors, and each one waits for its own kind of smell.
One of them is really, really good at catching the soapy stuff.
Scientists checked the DNA of thousands of people.
The soap tasters often had a tiny change, right next to the gene for that sensor.
So for them, dinner tastes like a bubble bath.
But genes aren't everything. People who grow up eating it are less likely to hate it.
Want to survive taco night? Crush the leaves first. That breaks down some of the soapy smell.
Or just tell your friend your DNA said no."""
S["asparagus"]="""You eat asparagus for dinner. Later you go pee, and something has gone terribly wrong.
It smells like rotten cabbage.
Relax, you're not broken. It's the asparagus.
It has a special acid inside that you don't find in other vegetables.
Your body chops that acid up, and it turns into gas full of sulfur.
Sulfur is what makes rotten eggs and skunks stink.
And those gases are super light, so they fly out of the toilet and straight up your nose.
It can start just fifteen minutes after you eat.
But here's the weird part. Lots of people swear it never happens to them.
So scientists asked almost seven thousand people.
Six out of ten said they can't smell it at all.
Their pee probably stinks too. Their nose just can't pick it up.
So if you can smell it, congratulations. You have a superpower.
It's just a really gross one."""
S["pineapple"]="""You eat a whole bowl of pineapple, and your tongue starts to sting.
That's because while you're eating the pineapple, the pineapple is eating you.
No, really.
Pineapple is packed with bromelain, a bunch of enzymes that cut up protein.
Think of them as tiny scissors.
And your tongue, your cheeks and your lips? Full of protein.
So with every bite, the scissors snip at the slimy layer that protects your mouth.
Then the sour juice gets in, and it burns.
Cooks even use pineapple to turn tough meat soft.
So why don't you melt? Because you win the fight.
Your stomach acid wrecks the scissors, and your mouth grows new skin really fast.
Want it to stop stinging? Grill it. Heat breaks the scissors.
That's why pineapple from a can barely stings.
So don't feel bad for the pineapple. It bit you first."""
S["dessert"]="""You're so full you can't move. Then somebody brings out cake.
And suddenly, there's room. How?
You don't have a second stomach. But your brain acts like you do.
Every bite of the same food gets a little more boring.
So by plate two, your brain is done with pasta. It says, we're full.
But it's not really full. It's just full of pasta.
Cake is new. Cake is sweet. So your brain hits the reset button.
And your stomach helps. Sugar makes it relax and stretch a little.
In mice, scientists found the same brain cells that say I'm full also say, give me sugar.
This trick kept our ancestors healthy, because eating different foods means more vitamins.
It's also why you lose control at a buffet.
So no, you're not greedy. Your dessert stomach is real.
It just lives in your head."""
S["coffeepoop"]="""You take three sips of coffee, and your body says, bathroom. Now.
It's not just you. In one study, about three in ten people said coffee makes them go.
And it's fast. It can kick in after four minutes.
The coffee is still in your stomach. So how?
When coffee lands, your stomach sends out a message.
It says, new stuff coming in, clear some space.
Way down at the end of the pipe, your colon gets the note and starts to squeeze.
One test found coffee gets it moving as much as a whole meal.
You'd think it's the caffeine. But decaf does it too, just a bit weaker.
So something else in the coffee is helping, and scientists still aren't sure what.
And mornings are the worst, because your colon wakes up when you do.
So coffee doesn't just wake you up.
It wakes up everybody."""
S["toothpaste"]="""You brush your teeth, grab some orange juice, and it tastes like betrayal.
The juice is fine. Your tongue got hacked.
Most toothpaste has a soap in it called SLS. It makes all that foam.
Now, your tongue is covered in taste sensors. Some catch sweet, and some catch bitter.
The soap does two rude things to them.
It turns the sweet ones down, so the sugar in your juice goes missing.
And scientists think it washes away the fats that keep your bitter ones quiet.
So sweet is asleep, and bitter is screaming.
Orange juice was always a little bitter. You just never noticed.
Don't worry, it wears off. Just give it a few minutes.
And don't just flip the order. Juice makes your teeth soft for a while, so brushing right after can hurt them.
So every morning, you have to pick one.
Clean teeth, or a happy breakfast."""
S["garlic"]="""You ate garlic bread, you brushed twice, and you still smell like garlic.
Because the smell isn't in your mouth anymore. It's in your blood.
When you crush garlic, it makes a bunch of stinky sulfur stuff.
Most of it, you can brush away.
But one of them is a survivor. Your body can't break it down fast enough.
So it slips into your blood, and takes a tour of your whole body.
When the blood gets to your lungs, the smell hops out, and you breathe it on your friends.
Some of it even comes out in your sweat.
And the tour can last a whole day.
So what helps? Raw apple, mint leaves, or a glass of milk.
In tests, they cut the garlic smell way down, and milk worked best with the meal, not after.
Or use the oldest trick there is.
Make sure everybody else eats the garlic too."""
S["beans"]="""You eat a big bowl of beans, and a few hours later, you're a trumpet.
But the beans don't make the gas. Something living inside you does.
Beans are full of special sugars that your body can't cut up. You don't have the right tool.
So the sugar slides right through your stomach, untouched.
Then it lands in your large intestine, where trillions of bacteria live.
And for them, it's a free pizza delivery.
They eat the sugar, and they let out gas.
Most of that gas doesn't even smell.
The stink is a tiny bit of sulfur. Less than one percent.
But all that gas needs an exit. And you know where the exit is.
Want less music? Soak the beans overnight, and throw out the water.
And don't give up on beans. In studies, most people got less gassy after a few weeks.
So a fart is just a trillion tiny friends, saying thanks for lunch."""
S["cereal"]="""Look at the last few loops of cereal in your bowl. They always end up hugging.
Nobody pushed them. They just find each other.
Scientists really studied this. They call it the Cheerios effect.
It starts with the milk. The top of it acts like a stretchy skin.
Around every loop, that skin bends up a little, like a tiny hill.
Cereal is light, so it always wants to float higher.
Put two loops close together, and each one climbs the other one's hill.
So they slide together, and they stick.
The side of the bowl makes a hill too. That's why some get stuck on the edge.
Some baby beetles even use this trick. They bend their backs, and the water pulls them up to land.
So your cereal isn't lonely.
It's just going uphill, together."""
S["flamingo"]="""Baby flamingos aren't pink. They're grey.
So who painted them? Lunch did.
Flamingos eat algae and tiny shrimp that are full of color.
It's the same family of color that makes carrots orange.
They eat with their head upside down, and use their beak like a strainer.
Then their body takes the color out of the food, and sends it to their feathers.
It takes a few years to go fully pink.
Take that food away, and the new feathers grow in pale. So zoos put color in their food.
And pink is a big deal. It shows everyone you're healthy and good at finding food.
Some flamingos even wear makeup. They rub pink oil from near their tail onto their feathers.
Can it happen to you? Kind of. Eat way too many carrots, and your skin turns a bit orange.
So you really are what you eat.
Flamingos just look better doing it."""
S["knead"]="""Your cat climbs on your lap, and starts making biscuits.
Push, push, push. Eyes half closed. Claws in your leg. Ouch.
So what is going on in there?
It starts when they're tiny. Kittens push on mom's belly to get the milk flowing.
So their brain learns one thing. Pushing means warm, safe and full.
They grow up, but the feeling stays. And now, your lap is mom.
Cats also have scent glands in their paws.
So every push leaves a little smell that says, this one's mine.
You can't smell it. But other cats can.
Some experts think wild cats also did it to pat down grass and make a soft bed.
So is it love? Pretty much. A cat that kneads you feels safe with you.
If the claws hurt, don't get mad. Just put a thick blanket on your lap.
And congratulations. You're a mom, a bed, and property."""
S["flyswat"]="""You swing at a fly, and you miss. You swing again, and you miss again.
You're not slow. To a fly, you're in slow motion.
If a light flashes about sixty times a second, your eyes just see one steady glow.
A fly can still see every flash at more than two hundred.
So your big scary hand looks like it's moving through honey.
And its eyes see almost all the way around, so you can't sneak up on it.
Then it gets worse. The fly works out where you're coming from.
It moves its legs into position, and jumps the other way.
All of that takes about a tenth of a second.
So how do you win? Don't aim at the fly.
Aim a little ahead, where it's about to jump.
Or just open a window, and let it leave.
It already thinks it won."""
S["birdwire"]="""This wire could kill you. And this bird is taking a nap on it.
Is it magic? Rubber feet? Nope.
Electricity only moves when it has somewhere to go.
It wants to get from a place with a big push to a place with a small push.
But both of the bird's feet are on the same wire. Same push on both sides.
So going through the bird is pointless. The metal is way easier.
The electricity just walks on by.
But if the bird touches a second wire, everything changes.
Now the bird is a bridge. Zap.
That's why big birds like eagles are in real danger. Their wings can touch two wires at once.
So power companies add covers, and put the wires further apart.
And you? You're touching the ground, so you're a bridge too. Never go near a power line.
The bird isn't special. It's just minding its own business."""
S["prealarm"]="""Your alarm is set for seven. You open your eyes. It's six fifty nine.
How did your body know?
Deep in your brain is a tiny clock, made of about twenty thousand cells.
Morning light keeps it on time.
Wake up at the same time every day, and that clock learns the pattern.
So before the alarm, it starts warming you up. Your temperature climbs, and wake up hormones rise.
In one study, people were told they'd be woken at six.
Around five, their wake up hormones started climbing. All by themselves.
The people who got a surprise wake up? No early climb at all.
So your brain was watching the clock, while you were asleep.
But be honest. You also forget all the mornings it didn't work.
Want it more often? Keep the same bedtime, even on weekends.
Then your alarm has only one job left. Being late."""
S["phantom"]="""Your phone buzzes in your pocket. You grab it. Nothing.
No text. No call. And your phone is on the table.
So what just buzzed?
In one study, almost nine in ten students had felt it too.
It's called a phantom vibration. And your phone didn't do it. Your brain did.
All day, your skin sends in tiny signals. A muscle twitches. Your jeans rub.
Normally, your brain throws those away.
But you taught it that one little buzz really matters.
So now it's on guard, all day long, asking, was that it?
And it would rather be wrong than miss a message.
It's like a smoke alarm that goes off when you make toast.
Want it to stop? Turn off vibrate, or keep your phone somewhere new.
Nobody texted you. Your leg just misses them."""
S["papercut"]="""You fell off your bike and walked it off. But this tiny piece of paper? You're done.
How can a cut you can barely see hurt so much?
Start with the place. Your fingertips are packed with nerve endings, way more than your arm or your back.
Then there's the blade. Paper looks smooth, but zoom in, and the edge is rough, like a saw.
So it doesn't make a nice clean slice. It rips.
And the cut is shallow. It hits the nerves, but it barely bleeds.
With no blood, there's no scab to cover it up. So those nerves just sit there, wide open.
And you use that finger for everything, so it keeps opening again.
Scientists even tested which paper is the worst.
Too thick, and it can't cut. Too thin, and it just bends.
The most dangerous one was about as thin as a magazine page.
So wash it, put a bandage on it, and be brave.
And tell your teacher homework is dangerous."""
S["nostril"]="""You're lying in bed, and one side of your nose is totally blocked.
You roll over. Now it's the other side.
Your nose isn't broken. It's taking turns.
Inside your nose are soft bumps that fill up with blood, like little balloons.
One side puffs up, while the other side opens wide.
Then a few hours later, they swap. It's called the nasal cycle.
You never notice, until you get a cold. Then everything is puffy, and the resting side shuts completely.
But why take turns? Air dries your nose out.
So scientists think one side rests and gets wet again, while the other one works.
It may even help you smell. Some smells need fast air, and some need slow air.
And rolling over really does change it. The side on the bottom fills up.
So sleep with the blocked side on top.
Your nose isn't lazy. It's two workers sharing one job."""
S["petrichor"]="""It hasn't rained in weeks. Then it does, and the whole world smells amazing.
But water doesn't smell like anything. So what is that?
It's dirt burps. Seriously.
When it's dry, plants leave oils in the ground. And tiny bacteria in the soil make something called geosmin.
Then a raindrop lands, and it traps little air bubbles under it.
The bubbles race up through the drop and pop, just like soda.
And every pop throws that smell into the air.
Wind carries it around, so sometimes you smell the rain before it gets to you.
And your nose is crazy good at this one.
You could smell one teaspoon of geosmin in about two hundred Olympic pools.
Maybe that's because, long ago, the smell of rain meant water was close.
The smell even has a name. Petrichor.
It sounds a lot nicer than dirt burps."""
S["poolsmell"]="""You know that strong swimming pool smell? It doesn't mean the pool is clean.
It means somebody peed in it.
A really clean pool barely smells at all.
Chlorine has one job. It kills germs.
But when it runs into pee and sweat, it gets stuck to them, and turns into something new.
That new stuff is called chloramines. And that's what you smell.
It's also what makes your eyes red.
So the stronger the smell, the more gross stuff is in the water.
How much pee are we talking? Scientists tested one big pool, and found about seventy five liters.
That's around half a bathtub.
And while the chlorine is busy with pee, it's not fighting germs.
The fix is easy. Take a one minute shower before you jump in, and use the actual toilet.
So next time a pool smells super clean, maybe keep your mouth closed."""
S["pizzaburn"]="""The pizza just came out. You know it's too hot. You bite it anyway.
And there goes the roof of your mouth.
Why is it always that one spot?
Well, the skin up there is thin, and right behind it is hard bone.
Now look at the pizza. The crust is full of air, so it cools down fast.
It feels safe. It's a trap.
The sauce and the cheese are full of water, and water holds a lot of heat.
So same oven, same pizza, but the top is still lava.
Then the cheese sticks to the roof of your mouth, and it just keeps cooking you.
Your tongue can run away. The roof can't.
The good news is, your mouth heals fast. Most of the time, about a week.
So all you have to do is wait five minutes.
You won't. Nobody ever does."""
if __name__=="__main__":
    for k,t in S.items():
        os.makedirs(f"episodes/{k}",exist_ok=True); open(f"episodes/{k}/script.txt","w",encoding="utf8",newline="\n").write(t+"\n")
        print(k,len(t.split()),"words",len(t.split("\n")),"lines")
