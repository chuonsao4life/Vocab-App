import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

u4 = next(u for b in d['books'] for u in b['units'] if u['id'] == 'des-b2-unit-4')
exs = u4['exercises']

# Categorize all 98 exercises
sec_a = []
sec_b = []
sec_c = []
sec_d = []
sec_e = []
sec_f = []
sec_g = []
sec_h = []
sec_i = []
sec_j = []

for ex in exs:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Sec A: evening, cricket, bus, headache, prison, waiter, taxi, music, chemistry, 1920s
    if 'time in' in p and 'sun' in p: sec_a.append((1, eid))
    elif 'south africa' in p and 'eleven players' in p: sec_a.append((2, eid))
    elif 'catch' in p and '(bus)' in p: sec_a.append((3, eid))
    elif 'had' in p and '(headache)' in p: sec_a.append((4, eid))
    elif 'sent to' in p and 'three years' in p: sec_a.append((5, eid))
    elif 'works as' in p and '(waiter)' in p: sec_a.append((6, eid))
    elif "underground doesn't run" in p: sec_a.append((7, eid))
    elif 'listen to _____ in my free time' in p: sec_a.append((8, eid))
    elif 'favourite subject at school is' in p: sec_a.append((9, eid))
    elif 'jazz music appeared' in p: sec_a.append((10, eid))
    
    # Sec B: a, the, DVD, coffee, unique, glass, honour, good chance, mediterranean, doctor, mars
    elif "we've got _ new english teacher" in p: sec_b.append((1, eid))
    elif "here's ___ dvd" in p: sec_b.append((2, eid))
    elif "we're out of ______ coffee" in p: sec_b.append((3, eid))
    elif "prize is _ unique opportunity" in p: sec_b.append((4, eid))
    elif "glass in your bedroom window" in p: sec_b.append((5, eid))
    elif "honour to be here" in p: sec_b.append((6, eid))
    elif "good chance we'll be late" in p: sec_b.append((7, eid))
    elif "major oil spill in ___ mediterranean" in p: sec_b.append((8, eid))
    elif "finding it difficult to sleep at ______ night" in p: sec_b.append((9, eid))
    elif "manned mission to ______" in p: sec_b.append((10, eid))
    
    # Sec C: find extra word (10)
    elif 'the many people who appear in the news' in p: sec_c.append((1, eid))
    elif 'find that a sudden fame' in p: sec_c.append((2, eid))
    elif 'the national press can be an unforgiving' in p: sec_c.append((3, eid))
    elif "'the loss of the privacy that comes with fame" in p: sec_c.append((4, eid))
    elif 'difficult time. this is especially the case' in p: sec_c.append((5, eid))
    elif 'in the news because of a tragedy or the serious' in p: sec_c.append((6, eid))
    elif 'under a most stress' in p: sec_c.append((7, eid))
    elif 'microphones and the cameras' in p: sec_c.append((8, eid))
    elif 'public, but an innocent people' in p: sec_c.append((9, eid))
    elif "'the media have a responsibility to inform the public" in p: sec_c.append((10, eid))
    
    # Sec D: subject-verb agreement (7)
    elif 'clothes you bought me for my birthday' in p: sec_d.append((1, eid))
    elif 'information we had received' in p: sec_d.append((2, eid))
    elif 'my new jeans ___ (be) in the wash' in p: sec_d.append((3, eid))
    elif 'luggage on a plane' in p: sec_d.append((4, eid))
    elif 'your hair _____ (look)' in p: sec_d.append((5, eid))
    elif 'look on her face that the news' in p: sec_d.append((6, eid))
    elif 'my money __ (be) in my other jacket' in p: sec_d.append((7, eid))
    
    # Sec E: mistakes in UFO passage (10)
    elif 'receiving informations about a spaceship' in p: sec_e.append((1, eid))
    elif 'large ship seems to be made of glasses' in p: sec_e.append((2, eid))
    elif 'viết lại từ sau ở dạng chuẩn' in p and 'eyewitness' in p: sec_e.append((3, eid))
    elif 'clothes was made of metal' in p: sec_e.append((4, eid))
    elif 'their hairs was bright green' in p and 'nhập từ đúng thay thế cho' in p: sec_e.append((5, eid))
    elif 'sau khi sửa' in p and "'hairs' thành 'hair'" in p: sec_e.append((6, eid))
    elif 'wearing a jean' in p: sec_e.append((7, eid))
    elif 'police advice are to stay indoors' in p: sec_e.append((8, eid))
    elif 'under no circumstances approach the spaceship' in p: sec_e.append((9, eid))
    elif 'usual schedule to bring you an important news' in p: sec_e.append((10, eid))
    
    # Sec F: sentence transformations (8)
    elif 'not many people came to the party' in p: sec_f.append((1, eid))
    elif 'witness described the mugger to the police' in p: sec_f.append((2, eid))
    elif "there isn't much sugar left" in p: sec_f.append((3, eid))
    elif 'becoming a firefighter when i leave school' in p: sec_f.append((4, eid))
    elif "shocked by the news and didn't know what to do" in p: sec_f.append((5, eid))
    elif "aren't many good films out at the moment" in p: sec_f.append((6, eid))
    elif "didn't eat much dessert because i'm on a diet" in p: sec_f.append((7, eid))
    elif 'you have lots of hats' in p: sec_f.append((8, eid))
    
    # Sec G: match sentences (8)
    elif "nối các từ cho sẵn" in p and "very little time" in p: sec_g.append((1, eid))
    elif "nối các từ cho sẵn" in p and "few complaints" in p and "happily" in p: sec_g.append((2, eid))
    elif "nối các từ cho sẵn" in p and "my dad just got a good job" in p: sec_g.append((3, eid))
    elif "nối các từ cho sẵn" in p and "pollution is improving" in p: sec_g.append((4, eid))
    elif "nối các từ cho sẵn" in p and "my mum has lost her job" in p: sec_g.append((5, eid))
    elif "nối các từ cho sẵn" in p and "my lesson's been cancelled" in p: sec_g.append((6, eid))
    elif "nối các từ cho sẵn" in p and "it's a shame that" in p: sec_g.append((7, eid))
    elif "nối các từ cho sẵn" in p and "unfortunately" in p: sec_g.append((8, eid))
    
    # Sec H: quantifiers (few, a few, little, a little) (12)
    elif 'end of the exam, check your answers' in p: sec_h.append((1, eid))
    elif "give me ____ minutes and i'll be ready" in p: sec_h.append((2, eid))
    elif "milk left so get some when you go" in p: sec_h.append((3, eid))
    elif "practice every day and you'll soon be able" in p: sec_h.append((4, eid))
    elif "disappointed that ___ of the members came" in p: sec_h.append((5, eid))
    elif "sprinkle _______ sugar on the strawberries" in p: sec_h.append((6, eid))
    elif "i have ______ hope of playing football" in p: sec_h.append((7, eid))
    elif "could you help me with ____ exercises" in p: sec_h.append((8, eid))
    elif "coffee left, if anyone wants some" in p: sec_h.append((9, eid))
    elif "becoming an astronaut is so demanding" in p: sec_h.append((10, eid))
    elif "meet you in half an hour - i've got ____ e-mails" in p: sec_h.append((11, eid))
    elif "many people feel there's ______ point in voting" in p: sec_h.append((12, eid))
    
    # Sec I & J: Sandy & Ray cloze (18) and rewrites (5)
    # Let's check prompt text for Sandy & Ray
    elif 'điền mạo từ thích hợp vào chỗ trống' in p:
        # We will separate by gap number or options
        pass
    elif 'thêm mạo từ vào đúng vị trí' in p:
        if 'went to theatre last night' in p: sec_j.append((9, eid))
        elif 'give me ring tomorrow before i go to work' in p: sec_j.append((10, eid))
        elif 'mount vesuvius' in p: sec_j.append((11, eid))
        elif '19th century went to school' in p: sec_j.append((12, eid))
        elif 'gave up karate' in p: sec_j.append((13, eid))

print(f"Sec A: {len(sec_a)} / 10")
print(f"Sec B: {len(sec_b)} / 10")
print(f"Sec C: {len(sec_c)} / 10")
print(f"Sec D: {len(sec_d)} / 7")
print(f"Sec E: {len(sec_e)} / 10")
print(f"Sec F: {len(sec_f)} / 8")
print(f"Sec G: {len(sec_g)} / 8")
print(f"Sec H: {len(sec_h)} / 12")
print(f"Sec J rewrites: {len(sec_j)} / 5")
