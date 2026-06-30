import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateMeeting = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    date: '2026-06-25',
    startTime: '09:00',
    endTime: '10:30',
    room: '',
    notes: ''
  });

  const handleCancel = () => {
    navigate('/meetings');
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-6 bg-slate-50 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Tạo cuộc họp mới</h2>
          <p className="text-xs text-gray-400 mt-1">Vui lòng điền đầy đủ thông tin lịch trình chi tiết cuộc họp phòng</p>
        </div>

        <form className="p-8 space-y-5 text-sm text-gray-700">
          <div>
            <label className="block font-bold text-gray-600 mb-1.5">Tiêu đề cuộc họp</label>
            <input type="text" placeholder="Nhập tiêu đề cuộc họp..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block font-bold text-gray-600 mb-1.5">Ngày họp</label>
              <input type="date" value={formData.date} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block font-bold text-gray-600 mb-1.5">Thời gian họp</label>
              <div className="flex items-center space-x-2">
                <input type="time" value={formData.startTime} className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-center focus:outline-none" />
                <span className="text-gray-400 font-medium">đến</span>
                <input type="time" value={formData.endTime} className="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-center focus:outline-none" />
              </div>
              <span className="text-xs text-blue-500 font-bold block mt-1.5">⏱️ Khoảng thời gian: 1 tiếng 30 phút</span>
            </div>
          </div>

          <div>
            <label className="block font-bold text-gray-600 mb-1.5">Chọn phòng họp</label>
            <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500">
              <option value="">-- Chọn phòng họp tương ứng --</option>
              <option value="A101">Phòng A101 (Sức chứa 15 người)</option>
              <option value="B201">Phòng B201 (Sức chứa 10 người)</option>
              <option value="C301">Phòng C301 (Sức chứa 50 người)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-gray-600 mb-1.5">Người tham gia</label>
            <input type="text" placeholder="Tìm kiếm nhân viên tham dự cuộc họp..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block font-bold text-gray-600 mb-1.5">Ghi chú cuộc họp</label>
            <textarea rows="3" placeholder="Nội dung tóm tắt sơ lược..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500" />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-50">
            <button type="button" onClick={handleCancel} className="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold rounded-xl transition">
              Hủy
            </button>
            <button type="submit" className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition">
              Tạo cuộc họp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMeeting;