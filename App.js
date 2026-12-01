import React, { useEffect, useRef, useState } from 'react';
import {
  Animated, Easing, View, Text, Pressable, ScrollView, TextInput,
  Modal, Switch, SafeAreaView, Platform, StatusBar as RNStatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const GOLD = '#E8C98A';
const PLUM = '#2A1745';
const INK = '#150F22';
const PRODUCTS = [
  { id: 1, name: 'Aurora Chronograph', cat: 'Watches', price: 420, icon: '⌚', tint: '#3A2457', note: 'Sapphire glass, 40mm steel case.' },
  { id: 2, name: 'Meridian Tote', cat: 'Bags', price: 265, icon: '👜', tint: '#5B2A3C', note: 'Full-grain Italian leather.' },
  { id: 3, name: 'Halo Headphones', cat: 'Tech', price: 189, icon: '🎧', tint: '#1F3A4D', note: '40-hour battery, adaptive noise control.' },
  { id: 4, name: 'Solstice Shades', cat: 'Style', price: 145, icon: '🕶️', tint: '#4D3A1F', note: 'Polarized lenses, titanium frame.' },
  { id: 5, name: 'Noir Sneakers', cat: 'Style', price: 210, icon: '👟', tint: '#2F2F45', note: 'Hand-stitched, recycled soles.' },
  { id: 6, name: 'Lumen Desk Lamp', cat: 'Home', price: 98, icon: '💡', tint: '#4A4220', note: 'Warm to cool dimming, touch control.' },
  { id: 7, name: 'Ember Candle Set', cat: 'Home', price: 54, icon: '🕯️', tint: '#4D2A1F', note: 'Three hand-poured soy candles.' },
  { id: 8, name: 'Orbit Smart Ring', cat: 'Tech', price: 299, icon: '💍', tint: '#243D3A', note: 'Sleep, heart rate and activity tracking.' },
];
const CATS = ['All', 'Watches', 'Bags', 'Tech', 'Style', 'Home'];
const WEEK = [40, 85, 30, 120, 65, 20, 95];
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const money = (n) => '$' + n.toFixed(2);

/* ---------- Opening animation ---------- */
function Splash({ onDone }) {
  const ring = useRef(new Animated.Value(0)).current;
  const logo = useRef(new Animated.Value(0)).current;
  const title = useRef(new Animated.Value(0)).current;
  const powered = useRef(new Animated.Value(0)).current;
  const sweep = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(ring, { toValue: 1, duration: 1100, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.parallel([
        Animated.spring(logo, { toValue: 1, friction: 5, useNativeDriver: true }),
        Animated.timing(sweep, { toValue: 1, duration: 900, useNativeDriver: true }),
      ]),
      Animated.timing(title, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(powered, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.delay(900),
    ]).start(onDone);
  }, []);

  const spin = ring.interpolate({ inputRange: [0, 1], outputRange: ['-180deg', '0deg'] });
  const sweepX = sweep.interpolate({ inputRange: [0, 1], outputRange: [-120, 120] });

  return (
    <LinearGradient colors={[INK, PLUM, '#4A2468']} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{
        width: 170, height: 170, borderRadius: 85, borderWidth: 2, borderColor: GOLD,
        alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
        opacity: ring, transform: [{ rotate: spin }, { scale: ring }],
      }}>
        <Animated.Text style={{ fontSize: 84, color: GOLD, fontWeight: '200', fontStyle: 'italic', opacity: logo, transform: [{ scale: logo }] }}>C</Animated.Text>
        <Animated.View style={{ position: 'absolute', width: 40, height: 260, backgroundColor: 'rgba(255,255,255,0.28)', transform: [{ translateX: sweepX }, { rotate: '20deg' }] }} />
      </Animated.View>
      <Animated.Text style={{ marginTop: 36, fontSize: 30, letterSpacing: 6, color: '#fff', fontWeight: '300', opacity: title }}>COHLANS</Animated.Text>
      <Animated.Text style={{ marginTop: 6, fontSize: 14, letterSpacing: 4, color: GOLD, opacity: title }}>Shopping</Animated.Text>
      <Animated.Text style={{ position: 'absolute', bottom: 48, fontSize: 12, color: 'rgba(255,255,255,0.65)', opacity: powered }}>
        Powered by Cohlans Creative Studios™
      </Animated.Text>
    </LinearGradient>
  );
}

/* ---------- Onboarding ---------- */
const SLIDES = [
  { icon: '🛍️', h: 'Pieces worth keeping', p: 'A small, carefully chosen collection. No endless scrolling.' },
  { icon: '👛', h: 'Your wallet, built in', p: 'Pay in one tap and see exactly where your money goes.' },
  { icon: '📦', h: 'Delivered with care', p: 'Track every order from our door to yours.' },
];
function Onboarding({ onDone }) {
  const [i, setI] = useState(0);
  const s = SLIDES[i];
  return (
    <LinearGradient colors={[INK, PLUM]} style={{ flex: 1, padding: 32, justifyContent: 'center' }}>
      <Text style={{ fontSize: 96, textAlign: 'center' }}>{s.icon}</Text>
      <Text style={{ color: '#fff', fontSize: 32, fontWeight: '300', marginTop: 32 }}>{s.h}</Text>
      <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 17, lineHeight: 26, marginTop: 12 }}>{s.p}</Text>
      <View style={{ flexDirection: 'row', marginTop: 32 }}>
        {SLIDES.map((_, k) => (
          <View key={k} style={{ height: 4, width: k === i ? 28 : 8, borderRadius: 2, marginRight: 6, backgroundColor: k === i ? GOLD : 'rgba(255,255,255,0.3)' }} />
        ))}
      </View>
      <Pressable onPress={() => (i < 2 ? setI(i + 1) : onDone())} style={{ backgroundColor: GOLD, padding: 18, borderRadius: 14, marginTop: 40, alignItems: 'center' }}>
        <Text style={{ color: INK, fontWeight: '700', fontSize: 16 }}>{i < 2 ? 'Next' : 'Start shopping'}</Text>
      </Pressable>
    </LinearGradient>
  );
}

/* ---------- Main app ---------- */
function Main() {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState('Shop');
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [cart, setCart] = useState({});
  const [favs, setFavs] = useState({});
  const [sel, setSel] = useState(null);
  const [balance, setBalance] = useState(1850);
  const [tx, setTx] = useState([
    { id: 'a', t: 'Salary deposit', amt: 2400 },
    { id: 'b', t: 'Coffee roasters', amt: -18.5 },
    { id: 'c', t: 'Transit pass', amt: -64 },
  ]);
  const [msg, setMsg] = useState('');

  const c = dark
    ? { bg: INK, card: '#201833', text: '#F6F1E7', sub: '#A99FBF', line: '#33294A' }
    : { bg: '#F6F1E7', card: '#FFFFFF', text: '#1E1630', sub: '#7A708C', line: '#E3DACB' };

  const list = PRODUCTS.filter((p) => (cat === 'All' || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const count = items.reduce((n, p) => n + cart[p.id], 0);
  const total = items.reduce((n, p) => n + cart[p.id] * p.price, 0);
  const add = (p, d = 1) => setCart((o) => {
    const n = (o[p.id] || 0) + d;
    const r = { ...o };
    if (n <= 0) delete r[p.id]; else r[p.id] = n;
    return r;
  });
  const checkout = () => {
    if (total > balance) { setMsg('Not enough balance for this order.'); return; }
    setBalance(balance - total);
    setTx([{ id: String(Date.now()), t: `Order (${count} items)`, amt: -total }, ...tx]);
    setCart({});
    setMsg('Order placed. Thank you!');
  };

  const Card = ({ children, style }) => (
    <View style={[{ backgroundColor: c.card, borderRadius: 18, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: c.line }, style]}>{children}</View>
  );
  const Title = ({ children }) => <Text style={{ color: c.text, fontSize: 28, fontWeight: '300', marginBottom: 14 }}>{children}</Text>;

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <SafeAreaView style={{ flex: 1, paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0 }}>
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 30 }} keyboardShouldPersistTaps="handled">
          {tab === 'Shop' && (
            <>
              <Title>Good evening</Title>
              <TextInput value={q} onChangeText={setQ} placeholder="Search the collection" placeholderTextColor={c.sub}
                style={{ backgroundColor: c.card, color: c.text, padding: 14, borderRadius: 14, borderWidth: 1, borderColor: c.line, marginBottom: 12 }} />
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
                {CATS.map((k) => (
                  <Pressable key={k} onPress={() => setCat(k)} style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, marginRight: 8, backgroundColor: cat === k ? GOLD : c.card, borderWidth: 1, borderColor: c.line }}>
                    <Text style={{ color: cat === k ? INK : c.text, fontWeight: '600' }}>{k}</Text>
                  </Pressable>
                ))}
              </ScrollView>
              {list.length === 0 && <Text style={{ color: c.sub }}>Nothing matches. Try another word or category.</Text>}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                {list.map((p) => (
                  <Pressable key={p.id} onPress={() => setSel(p)} style={{ width: '48%', marginBottom: 14 }}>
                    <View style={{ backgroundColor: p.tint, height: 150, borderRadius: 18, alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontSize: 60 }}>{p.icon}</Text>
                      <Pressable onPress={() => setFavs({ ...favs, [p.id]: !favs[p.id] })} style={{ position: 'absolute', top: 10, right: 12 }}>
                        <Text style={{ fontSize: 20, color: GOLD }}>{favs[p.id] ? '♥' : '♡'}</Text>
                      </Pressable>
                    </View>
                    <Text style={{ color: c.text, marginTop: 8, fontWeight: '600' }}>{p.name}</Text>
                    <Text style={{ color: c.sub }}>{money(p.price)}</Text>
                  </Pressable>
                ))}
              </View>
            </>
          )}

          {tab === 'Wallet' && (
            <>
              <Title>Wallet</Title>
              <LinearGradient colors={[PLUM, '#5B2A8A']} style={{ borderRadius: 22, padding: 22, marginBottom: 14 }}>
                <Text style={{ color: 'rgba(255,255,255,0.7)' }}>Available balance</Text>
                <Text style={{ color: '#fff', fontSize: 40, fontWeight: '200', marginVertical: 6 }}>{money(balance)}</Text>
                <Text style={{ color: GOLD, letterSpacing: 2 }}>•••• 4821</Text>
              </LinearGradient>
              <Card>
                <Text style={{ color: c.text, fontWeight: '600', marginBottom: 12 }}>Spending this week</Text>
                <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 130 }}>
                  {WEEK.map((v, k) => (
                    <View key={k} style={{ alignItems: 'center', width: 30 }}>
                      <View style={{ width: 20, height: v, borderRadius: 6, backgroundColor: k === 3 ? GOLD : '#6B4A9A' }} />
                      <Text style={{ color: c.sub, marginTop: 6 }}>{DAYS[k]}</Text>
                    </View>
                  ))}
                </View>
              </Card>
              <Card>
                <Text style={{ color: c.text, fontWeight: '600', marginBottom: 8 }}>Transactions</Text>
                {tx.map((t) => (
                  <View key={t.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderTopWidth: 1, borderColor: c.line }}>
                    <Text style={{ color: c.text }}>{t.t}</Text>
                    <Text style={{ color: t.amt > 0 ? '#5CC98B' : c.text, fontWeight: '600' }}>{t.amt > 0 ? '+' : '-'}{money(Math.abs(t.amt))}</Text>
                  </View>
                ))}
              </Card>
            </>
          )}

          {tab === 'Cart' && (
            <>
              <Title>Your cart</Title>
              {items.length === 0 && <Text style={{ color: c.sub }}>Your cart is empty. Add something from the Shop tab.</Text>}
              {items.map((p) => (
                <Card key={p.id} style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 34, marginRight: 14 }}>{p.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: c.text, fontWeight: '600' }}>{p.name}</Text>
                    <Text style={{ color: c.sub }}>{money(p.price)}</Text>
                  </View>
                  <Pressable onPress={() => add(p, -1)}><Text style={{ color: GOLD, fontSize: 26, paddingHorizontal: 10 }}>−</Text></Pressable>
                  <Text style={{ color: c.text }}>{cart[p.id]}</Text>
                  <Pressable onPress={() => add(p, 1)}><Text style={{ color: GOLD, fontSize: 26, paddingHorizontal: 10 }}>+</Text></Pressable>
                </Card>
              ))}
              {items.length > 0 && (
                <>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 }}>
                    <Text style={{ color: c.text, fontSize: 18 }}>Total</Text>
                    <Text style={{ color: c.text, fontSize: 18, fontWeight: '700' }}>{money(total)}</Text>
                  </View>
                  <Pressable onPress={checkout} style={{ backgroundColor: GOLD, padding: 18, borderRadius: 14, alignItems: 'center' }}>
                    <Text style={{ color: INK, fontWeight: '700', fontSize: 16 }}>Pay with wallet</Text>
                  </Pressable>
                </>
              )}
              {!!msg && <Text style={{ color: GOLD, marginTop: 14 }}>{msg}</Text>}
            </>
          )}

          {tab === 'Profile' && (
            <>
              <Title>Profile</Title>
              <Card style={{ alignItems: 'center' }}>
                <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: PLUM, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: GOLD, fontSize: 34, fontStyle: 'italic' }}>C</Text>
                </View>
                <Text style={{ color: c.text, fontSize: 20, marginTop: 10 }}>Guest Member</Text>
                <Text style={{ color: c.sub }}>{Object.values(favs).filter(Boolean).length} saved favorites</Text>
              </Card>
              <Card style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: c.text }}>Dark mode</Text>
                <Switch value={dark} onValueChange={setDark} trackColor={{ true: GOLD }} />
              </Card>
              <Text style={{ color: c.sub, textAlign: 'center', marginTop: 20, fontSize: 12 }}>Powered by Cohlans Creative Studios™</Text>
            </>
          )}
        </ScrollView>

        <View style={{ flexDirection: 'row', backgroundColor: c.card, borderTopWidth: 1, borderColor: c.line, paddingBottom: Platform.OS === 'ios' ? 6 : 0 }}>
          {[['Shop', '🛍️'], ['Wallet', '👛'], ['Cart', '🧺'], ['Profile', '👤']].map(([k, ic]) => (
            <Pressable key={k} onPress={() => { setTab(k); setMsg(''); }} style={{ flex: 1, alignItems: 'center', paddingVertical: 10 }}>
              <Text style={{ fontSize: 20, opacity: tab === k ? 1 : 0.5 }}>{ic}</Text>
              <Text style={{ fontSize: 11, color: tab === k ? GOLD : c.sub, marginTop: 2 }}>{k === 'Cart' && count ? `Cart (${count})` : k}</Text>
            </Pressable>
          ))}
        </View>
      </SafeAreaView>

      <Modal visible={!!sel} animationType="slide" onRequestClose={() => setSel(null)}>
        {sel && (
          <View style={{ flex: 1, backgroundColor: c.bg }}>
            <View style={{ backgroundColor: sel.tint, height: 340, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 140 }}>{sel.icon}</Text>
              <Pressable onPress={() => setSel(null)} style={{ position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(0,0,0,0.35)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 }}>
                <Text style={{ color: '#fff' }}>Close</Text>
              </Pressable>
            </View>
            <View style={{ padding: 24 }}>
              <Text style={{ color: c.sub }}>{sel.cat}</Text>
              <Text style={{ color: c.text, fontSize: 28, fontWeight: '300', marginVertical: 6 }}>{sel.name}</Text>
              <Text style={{ color: GOLD, fontSize: 22 }}>{money(sel.price)}</Text>
              <Text style={{ color: c.sub, fontSize: 16, lineHeight: 24, marginTop: 14 }}>{sel.note}</Text>
              <Pressable onPress={() => { add(sel); setSel(null); setTab('Cart'); setMsg(''); }} style={{ backgroundColor: GOLD, padding: 18, borderRadius: 14, marginTop: 28, alignItems: 'center' }}>
                <Text style={{ color: INK, fontWeight: '700', fontSize: 16 }}>Add to cart</Text>
              </Pressable>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}

export default function App() {
  const [stage, setStage] = useState('splash');
  return (
    <View style={{ flex: 1, backgroundColor: INK }}>
      <StatusBar style="light" />
      {stage === 'splash' && <Splash onDone={() => setStage('onboard')} />}
      {stage === 'onboard' && <Onboarding onDone={() => setStage('main')} />}
      {stage === 'main' && <Main />}
    </View>
  );
}
