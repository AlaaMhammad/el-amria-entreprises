import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-scale-in border-2 border-[#6a34a8]">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-xl p-4">
            <AlertTriangle className="w-12 h-12 text-[#124a30]" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[#6a34a8] text-center mb-3">تحذير: حذف الحساب</h2>

        {/* Message */}
        <p className="text-gray-600 text-center mb-6 leading-relaxed">
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box */}
        <div className="bg-gradient-to-r from-[#bbc9c3] to-[#a8b9b3] rounded-xl p-4 mb-6">
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#124a30]" />
            <p className="text-sm text-[#124a30] font-medium">
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-[#bbc9c3] bg-opacity-30 hover:bg-opacity-50 text-[#124a30] rounded-xl py-3 transition-all font-medium"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-gradient-to-r from-[#6a34a8] to-[#5a2888] hover:shadow-lg text-white rounded-xl py-3 transition-all flex items-center justify-center gap-2 font-medium"
          >
            <Trash2 className="w-4 h-4" />
            <span>حذف الحساب</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}