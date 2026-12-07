import { useBooking } from '../../context/BookingContext';

export default function MealPreOrderForm() {
  const { bookingDraft, updateDraft } = useBooking();
  const meal = bookingDraft.mealPreference;

  const updateMeal = (changes) => {
    updateDraft({ mealPreference: { ...meal, ...changes } });
  };

  return (
    <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Homemade Malvani Kitchen Pre-Order</h3>
          <p className="text-xs text-[#525B56]">Our kitchen cooks fresh home-style Veg & Non-Veg meals upon advance notice.</p>
        </div>
        <input
          type="checkbox"
          checked={meal.advanceFoodRequest}
          onChange={(e) =>
            updateMeal({
              advanceFoodRequest: e.target.checked,
              dietType: e.target.checked ? 'Both' : 'None',
            })
          }
          className="h-5 w-5 accent-[#1B3B2B]"
        />
      </div>

      {meal.advanceFoodRequest && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#525B56] mb-1">Meal Preference</label>
            <select
              value={meal.dietType}
              onChange={(e) => updateMeal({ dietType: e.target.value })}
              className="w-full border border-[#D5CEC2] px-3 py-2 text-sm"
            >
              <option value="Veg">Pure Veg Malvani Meals</option>
              <option value="Non-Veg">Non-Veg (Fish / Chicken Thalis)</option>
              <option value="Both">Both Veg & Non-Veg</option>
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#525B56] mb-1">Headcount & Meal Timing Notes</label>
            <input
              type="text"
              placeholder="e.g., Arrival night dinner for 6 guests"
              value={meal.notes}
              onChange={(e) => updateMeal({ notes: e.target.value })}
              className="w-full border border-[#D5CEC2] px-3 py-2 text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}