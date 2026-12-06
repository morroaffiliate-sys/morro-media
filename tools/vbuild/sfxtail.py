for t,s,g in C: add(s,max(0,t-0.3),g)
mix=np.tanh(mix)*0.8
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('sfx ok',len(C))
