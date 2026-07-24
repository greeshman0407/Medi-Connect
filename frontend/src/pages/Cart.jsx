import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function Cart() {
  const { cart, updateQty, removeItem, total, clear } = useCart();
  const { user } = useAuth();
  const nav = useNavigate();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [placing, setPlacing] = useState(false);

  const placeOrder = async () => {
    if (!user) return nav("/login");
    if (!address || !phone) return toast.error("Address and phone are required");
    if (cart.length === 0) return toast.error("Cart is empty");
    setPlacing(true);
    try {
      await api.post("/orders", { items: cart, address, phone });
      toast.success("Order placed — Cash on Delivery");
      clear();
      nav("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Order failed");
    } finally { setPlacing(false); }
  };

  return (
    <div className="pt-28 pb-20 px-6 lg:px-10 max-w-6xl mx-auto">
      <span className="tag-pill mb-3">Your cart</span>
      <h1 className="font-display text-4xl lg:text-5xl font-bold mb-8">Review & checkout</h1>

      {cart.length === 0 ? (
        <div className="bg-[#F2EFEB] rounded-[24px] p-12 text-center text-[#5C6A5A]">
          Your cart is empty. <a href="/pharmacy" className="text-[#2D4A22] font-semibold">Browse pharmacy</a>.
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.medicine_id} className="bg-white border border-[#E5E3DC] rounded-[20px] p-5 flex items-center gap-4" data-testid={`cart-item-${item.medicine_id}`}>
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <p className="font-display font-semibold">{item.name}</p>
                  <p className="text-sm text-[#2D4A22] font-bold mt-1">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2 bg-[#F2EFEB] rounded-full p-1">
                  <button onClick={() => updateQty(item.medicine_id, item.quantity - 1)} className="w-8 h-8 rounded-full hover:bg-white flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                  <span className="font-semibold w-6 text-center" data-testid={`qty-${item.medicine_id}`}>{item.quantity}</span>
                  <button onClick={() => updateQty(item.medicine_id, item.quantity + 1)} className="w-8 h-8 rounded-full hover:bg-white flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                </div>
                <button onClick={() => removeItem(item.medicine_id)} data-testid={`remove-${item.medicine_id}`} className="text-[#D96C4E] p-2 hover:bg-[#F2EFEB] rounded-full">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#E5E3DC] rounded-[24px] p-6 h-fit sticky top-24">
            <h3 className="font-display text-xl font-semibold mb-4">Delivery details</h3>
            <div className="flex flex-col gap-3">
              <textarea placeholder="Delivery address" value={address} onChange={(e) => setAddress(e.target.value)}
                data-testid="delivery-address" rows={3}
                className="bg-[#F9F8F6] border border-[#E5E3DC] rounded-[12px] px-4 py-3 text-sm" />
              <input placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)}
                data-testid="delivery-phone"
                className="bg-[#F9F8F6] border border-[#E5E3DC] rounded-[12px] px-4 py-3 text-sm" />
            </div>
            <div className="flex justify-between mt-6 pt-5 border-t border-[#E5E3DC]">
              <span className="text-sm text-[#5C6A5A]">Total</span>
              <span className="font-display text-2xl font-bold text-[#2D4A22]" data-testid="cart-total">₹{total}</span>
            </div>
            <p className="text-xs text-[#5C6A5A] mt-1">Cash on Delivery · Free delivery above ₹500</p>
            <button disabled={placing} onClick={placeOrder} data-testid="place-order-button"
              className="w-full mt-5 bg-[#D96C4E] hover:bg-[#C05A3D] text-white rounded-full py-4 font-semibold transition disabled:opacity-60">
              {placing ? "Placing…" : "Place order (COD)"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
